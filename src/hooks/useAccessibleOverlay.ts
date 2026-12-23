'use client';

import { useEffect, useId, useRef, type RefObject } from 'react';

export interface UseAccessibleOverlayOptions {
  isOpen: boolean;
  onClose: () => void;
  containerRef: RefObject<HTMLElement | null>;
  initialFocusRef?: RefObject<HTMLElement | null>;
  /**
   * Element inside document.body that contains this overlay and must remain non-inert.
   * Defaults to containerRef.current (appropriate for document.body portals).
   * Pass headerRef when rendering an overlay inside <header> (such as MobileMenu).
   */
  exemptRootRef?: RefObject<HTMLElement | null>;
  /**
   * Optional explicit trigger ref to restore focus to on close.
   * Defaults to document.activeElement captured when the overlay opened.
   */
  returnFocusRef?: RefObject<HTMLElement | null>;
  /**
   * Optional ordered refs outside containerRef (e.g. a header close toggle
   * paired with MobileMenu) that belong to this overlay's Tab/Shift+Tab cycle.
   */
  additionalFocusRefs?: RefObject<HTMLElement | null>[];
  closeOnEscape?: boolean;
  lockScroll?: boolean;
  isolateBackground?: boolean;
  trapFocus?: boolean;
  restoreFocus?: boolean;
}

interface OverlayStackEntry {
  id: string;
  containerRef: RefObject<HTMLElement | null>;
  exemptRootRef?: RefObject<HTMLElement | null>;
  isolateBackground: boolean;
  lockScroll: boolean;
}

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'area[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  'iframe',
  'video[controls]',
  'audio[controls]',
  '[contenteditable="true"]',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

const IGNORED_BODY_TAGS = new Set([
  'SCRIPT',
  'STYLE',
  'LINK',
  'NOSCRIPT',
  'TEMPLATE',
  'NEXT-ROUTE-ANNOUNCER',
]);

const overlayStack: OverlayStackEntry[] = [];
const managedInertElements = new Map<HTMLElement, boolean>();
let isScrollLocked = false;
let savedHtmlOverflowY = '';

function isElementVisibleForFocus(el: HTMLElement): boolean {
  if (el.hasAttribute('disabled') || el.getAttribute('aria-hidden') === 'true') {
    return false;
  }
  if (el.closest('[inert], [aria-hidden="true"]')) {
    return false;
  }
  return el.getClientRects().length > 0;
}

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
    isElementVisibleForFocus
  );
}

function findDirectBodyChild(node: HTMLElement | null): HTMLElement | null {
  if (!node || typeof document === 'undefined') return null;
  let curr: HTMLElement | null = node;
  while (curr && curr.parentElement !== document.body) {
    curr = curr.parentElement;
  }
  return curr && curr.parentElement === document.body ? curr : null;
}

function syncScrollLock(): void {
  if (typeof document === 'undefined') return;
  const shouldLock = overlayStack.some((entry) => entry.lockScroll);
  const rootEl = document.documentElement;

  if (shouldLock && !isScrollLocked) {
    savedHtmlOverflowY = rootEl.style.overflowY;
    rootEl.style.overflowY = 'hidden';
    isScrollLocked = true;
  } else if (!shouldLock && isScrollLocked) {
    rootEl.style.overflowY = savedHtmlOverflowY;
    savedHtmlOverflowY = '';
    isScrollLocked = false;
  }
}

function syncBackgroundIsolation(): void {
  if (typeof document === 'undefined') return;

  const isolatingEntries = overlayStack.filter((entry) => entry.isolateBackground);
  const topIsolating = isolatingEntries[isolatingEntries.length - 1];

  if (!topIsolating) {
    for (const [el, hadInert] of managedInertElements.entries()) {
      if (!hadInert) {
        el.removeAttribute('inert');
        el.inert = false;
      }
    }
    managedInertElements.clear();
    return;
  }

  const exemptBodyNodes = new Set<HTMLElement>();
  const topExemptNode = findDirectBodyChild(
    topIsolating.exemptRootRef?.current || topIsolating.containerRef.current
  );
  if (topExemptNode) {
    exemptBodyNodes.add(topExemptNode);
  }
  const topContainerBodyNode = findDirectBodyChild(topIsolating.containerRef.current);
  if (topContainerBodyNode) {
    exemptBodyNodes.add(topContainerBodyNode);
  }

  const shouldIsolateSet = new Set<HTMLElement>();
  for (const child of Array.from(document.body.children)) {
    if (!(child instanceof HTMLElement)) continue;
    if (IGNORED_BODY_TAGS.has(child.tagName)) continue;
    if (child.id === '__next-build-watcher' || child.hasAttribute('data-nextjs-toast')) {
      continue;
    }
    if (exemptBodyNodes.has(child)) continue;
    shouldIsolateSet.add(child);
  }

  // Restore any previously managed element that should no longer be inert
  for (const [el, hadInert] of Array.from(managedInertElements.entries())) {
    if (!shouldIsolateSet.has(el)) {
      if (!hadInert) {
        el.removeAttribute('inert');
        el.inert = false;
      }
      managedInertElements.delete(el);
    }
  }

  // Isolate newly covered body siblings
  for (const el of shouldIsolateSet) {
    if (!managedInertElements.has(el)) {
      const hadInert = el.hasAttribute('inert');
      managedInertElements.set(el, hadInert);
      if (!hadInert) {
        el.setAttribute('inert', '');
        el.inert = true;
      }
    }
  }
}

function isTopOverlay(id: string): boolean {
  return overlayStack.length > 0 && overlayStack[overlayStack.length - 1].id === id;
}

export function useAccessibleOverlay({
  isOpen,
  onClose,
  containerRef,
  initialFocusRef,
  exemptRootRef,
  returnFocusRef,
  additionalFocusRefs,
  closeOnEscape = true,
  lockScroll = true,
  isolateBackground = true,
  trapFocus = true,
  restoreFocus = true,
}: UseAccessibleOverlayOptions): void {
  const overlayId = useId();
  const onCloseRef = useRef(onClose);
  const additionalFocusRefsRef = useRef(additionalFocusRefs);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    additionalFocusRefsRef.current = additionalFocusRefs;
  }, [additionalFocusRefs]);

  useEffect(() => {
    if (!isOpen || typeof document === 'undefined') return;

    const capturedOpener =
      returnFocusRef?.current ||
      (document.activeElement instanceof HTMLElement ? document.activeElement : null);

    const entry: OverlayStackEntry = {
      id: overlayId,
      containerRef,
      exemptRootRef,
      isolateBackground,
      lockScroll,
    };

    overlayStack.push(entry);
    syncScrollLock();
    syncBackgroundIsolation();

    const focusTimer = window.setTimeout(() => {
      if (!isTopOverlay(overlayId)) return;
      const container = containerRef.current;
      if (!container) return;

      const preferred = initialFocusRef?.current;
      if (preferred && container.contains(preferred) && isElementVisibleForFocus(preferred)) {
        preferred.focus({ preventScroll: true });
        return;
      }

      const focusables = getFocusableElements(container);
      if (focusables.length > 0) {
        focusables[0].focus({ preventScroll: true });
        return;
      }

      if (!container.hasAttribute('tabindex')) {
        container.setAttribute('tabindex', '-1');
      }
      container.focus({ preventScroll: true });
    }, 0);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isTopOverlay(overlayId)) return;

      if (e.key === 'Escape' && closeOnEscape) {
        e.preventDefault();
        onCloseRef.current();
        return;
      }

      if (e.key === 'Tab' && trapFocus) {
        const container = containerRef.current;
        if (!container) return;

        const containerFocusables = getFocusableElements(container);
        const extraFocusables = (additionalFocusRefsRef.current ?? [])
          .map((ref) => ref.current)
          .filter(
            (el): el is HTMLElement =>
              Boolean(el) &&
              el instanceof HTMLElement &&
              el.isConnected &&
              isElementVisibleForFocus(el) &&
              !container.contains(el)
          );

        const focusables =
          extraFocusables.length === 0
            ? containerFocusables
            : Array.from(new Set([...extraFocusables, ...containerFocusables])).sort((a, b) => {
                if (a === b) return 0;
                const pos = a.compareDocumentPosition(b);
                if (pos & Node.DOCUMENT_POSITION_FOLLOWING) return -1;
                if (pos & Node.DOCUMENT_POSITION_PRECEDING) return 1;
                return 0;
              });

        if (focusables.length === 0) {
          e.preventDefault();
          if (!container.hasAttribute('tabindex')) {
            container.setAttribute('tabindex', '-1');
          }
          container.focus({ preventScroll: true });
          return;
        }

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement instanceof HTMLElement ? document.activeElement : null;
        const activeIndex = active ? focusables.indexOf(active) : -1;
        const activeInContainer = Boolean(active && container.contains(active));

        if (!activeInContainer && activeIndex === -1) {
          e.preventDefault();
          (e.shiftKey ? last : first).focus({ preventScroll: true });
          return;
        }

        if (e.shiftKey) {
          if (active === first) {
            e.preventDefault();
            last.focus({ preventScroll: true });
            return;
          }
          const prev = activeIndex > 0 ? focusables[activeIndex - 1] : null;
          if (prev && (!activeInContainer || !container.contains(prev))) {
            e.preventDefault();
            prev.focus({ preventScroll: true });
          }
        } else {
          if (active === last) {
            e.preventDefault();
            first.focus({ preventScroll: true });
            return;
          }
          const next =
            activeIndex !== -1 && activeIndex < focusables.length - 1
              ? focusables[activeIndex + 1]
              : null;
          if (next && (!activeInContainer || !container.contains(next))) {
            e.preventDefault();
            next.focus({ preventScroll: true });
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);

      const idx = overlayStack.findIndex((item) => item.id === overlayId);
      if (idx !== -1) {
        overlayStack.splice(idx, 1);
      }

      syncBackgroundIsolation();
      syncScrollLock();

      if (restoreFocus) {
        window.setTimeout(() => {
          if (overlayStack.length > 0) return;
          if (
            capturedOpener &&
            capturedOpener.isConnected &&
            isElementVisibleForFocus(capturedOpener)
          ) {
            capturedOpener.focus({ preventScroll: true });
          }
        }, 0);
      }
    };
  }, [
    isOpen,
    overlayId,
    containerRef,
    initialFocusRef,
    exemptRootRef,
    returnFocusRef,
    closeOnEscape,
    lockScroll,
    isolateBackground,
    trapFocus,
    restoreFocus,
  ]);
}
