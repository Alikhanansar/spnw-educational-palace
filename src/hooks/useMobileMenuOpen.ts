'use client';

import { useSyncExternalStore } from 'react';

const MOBILE_MENU_EVENT = 'spnw:mobile-menu-change';

function subscribe(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  window.addEventListener(MOBILE_MENU_EVENT, callback);
  return () => window.removeEventListener(MOBILE_MENU_EVENT, callback);
}

function getSnapshot(): boolean {
  if (typeof document === 'undefined') return false;
  return document.documentElement.dataset.mobileMenuOpen === 'true';
}

export function setMobileMenuOpenState(isOpen: boolean): void {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;
  document.documentElement.dataset.mobileMenuOpen = isOpen ? 'true' : 'false';
  window.dispatchEvent(new CustomEvent(MOBILE_MENU_EVENT));
}

export function useMobileMenuOpen(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, () => false);
}
