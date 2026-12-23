'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { ChevronRight, ArrowRight } from 'lucide-react';
import { NavItem } from '@/data/navigation';
import { academyData } from '@/data/academy';
import { useAccessibleOverlay } from '@/hooks/useAccessibleOverlay';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  items: NavItem[];
  pathname: string;
  onOpenEnroll: () => void;
  topOffset?: number | null;
  headerRef?: React.RefObject<HTMLElement | null>;
  returnFocusRef?: React.RefObject<HTMLElement | null>;
}

export default function MobileMenu({
  isOpen,
  onClose,
  items,
  pathname,
  onOpenEnroll,
  topOffset,
  headerRef,
  returnFocusRef,
}: MobileMenuProps) {
  const drawerRef = useRef<HTMLDivElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useAccessibleOverlay({
    isOpen,
    onClose,
    containerRef: drawerRef,
    initialFocusRef: firstLinkRef,
    exemptRootRef: headerRef,
    returnFocusRef,
    additionalFocusRefs: returnFocusRef ? [returnFocusRef] : undefined,
  });

  if (!isOpen) return null;

  return (
    <div
      ref={drawerRef}
      id="mobile-navigation"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
      style={topOffset !== null && topOffset !== undefined ? { top: `${topOffset}px` } : undefined}
      className="fixed inset-x-0 bottom-0 top-[81px] sm:top-[89px] z-50 lg:hidden flex flex-col bg-[#061D35]/98 backdrop-blur-xl border-t border-[#082746] p-5 sm:p-6 overflow-y-auto animate-in fade-in slide-in-from-top-4 duration-200"
    >
      <div className="flex flex-col gap-2">
        {items.map((item, idx) => {
          const isActive =
            item.href === '/'
              ? pathname === '/'
              : pathname.startsWith(item.href);

          return (
            <Link
              ref={idx === 0 ? firstLinkRef : undefined}
              key={item.label}
              href={item.href}
              onClick={onClose}
              className={`flex items-center justify-between px-4 py-3.5 rounded-xl text-base font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B83D] ${isActive
                ? 'bg-[#082746] text-[#FFC957] font-semibold border-l-4 border-[#F5B83D]'
                : 'text-slate-200 hover:bg-[#082746]/50 hover:text-white'
                }`}
            >
              <div className="flex items-center gap-2">
                <span>{item.label}</span>
                {item.badge && (
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-[#F5B83D] text-[#061D35]">
                    {item.badge}
                  </span>
                )}
              </div>
              <ChevronRight className={`w-4 h-4 ${isActive ? 'text-[#F5B83D]' : 'text-slate-500'}`} />
            </Link>
          );
        })}
      </div>

      {/* Mobile CTAs & Academy Info */}
      <div className="mt-8 pt-6 border-t border-[#082746] flex flex-col gap-3">
        <button
          type="button"
          onClick={() => {
            onClose();
            onOpenEnroll();
          }}
          className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-full font-semibold text-center bg-[#F5B83D] hover:bg-[#FFC957] text-[#061D35] shadow-lg cursor-pointer transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B83D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#061D35]"
        >
          <span>Inquire Now</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        <div className="text-center text-xs text-slate-400 mt-3 space-y-1">
          <p className="font-semibold text-white">{academyData.name}</p>
          <p>Hayatabad, Peshawar, Pakistan</p>
          <p className="text-[#F5B83D] pt-1">Tel: {academyData.contact.phonePrimary}</p>
        </div>
      </div>
    </div>
  );
}
