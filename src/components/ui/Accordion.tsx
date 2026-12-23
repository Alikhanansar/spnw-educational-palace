'use client';

import React, { useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface AccordionItem {
  id: string;
  title: string;
  content: string | React.ReactNode;
}

export interface AccordionProps {
  items: AccordionItem[];
  allowMultiple?: boolean;
  variant?: 'cards' | 'editorial';
  className?: string;
}

export default function Accordion({
  items,
  allowMultiple = false,
  variant = 'cards',
  className,
}: AccordionProps) {
  const instanceId = useId();
  const [openIds, setOpenIds] = useState<string[]>(items[0]?.id ? [items[0].id] : []);

  const toggle = (id: string) => {
    if (allowMultiple) {
      setOpenIds((prev) =>
        prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
      );
    } else {
      setOpenIds((prev) => (prev.includes(id) ? [] : [id]));
    }
  };

  const isEditorial = variant === 'editorial';

  return (
    <div
      className={cn(
        isEditorial
          ? 'rounded-2xl bg-white border border-slate-200/90 divide-y divide-slate-200/90 shadow-xs overflow-hidden'
          : 'space-y-3',
        className
      )}
    >
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        const buttonId = `${instanceId}-btn-${item.id}`;
        const panelId = `${instanceId}-panel-${item.id}`;

        return (
          <div
            key={item.id}
            className={cn(
              isEditorial
                ? cn(
                    'transition-colors duration-200 motion-reduce:transition-none border-l-[3px]',
                    isOpen
                      ? 'bg-white border-l-[#F5B83D]'
                      : 'bg-white border-l-transparent hover:bg-[#F5F8FC]/60'
                  )
                : cn(
                    'rounded-2xl border transition-colors duration-200 motion-reduce:transition-none overflow-hidden',
                    isOpen
                      ? 'bg-white border-[#F5B83D]/60 shadow-sm'
                      : 'bg-white/90 hover:bg-white border-slate-200'
                  )
            )}
          >
            <h3 className="m-0 font-sans">
              <button
                id={buttonId}
                type="button"
                onClick={() => toggle(item.id)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="w-full min-h-12 py-4 px-5 sm:px-6 text-left flex items-center justify-between gap-4 font-sans font-bold text-sm sm:text-base text-[#061D35] leading-snug cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#8F5E06]"
              >
                <span>{item.title}</span>
                <span
                  className={cn(
                    'w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors duration-200 motion-reduce:transition-none',
                    isOpen ? 'bg-[#061D35] text-[#F5B83D]' : 'bg-[#F5F8FC] text-[#061D35]'
                  )}
                  aria-hidden="true"
                >
                  <ChevronDown
                    className={cn(
                      'w-4 h-4 transition-transform duration-200 motion-reduce:transition-none',
                      isOpen && 'rotate-180'
                    )}
                  />
                </span>
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!isOpen}
              className={cn(
                'grid transition-[grid-template-rows,opacity,visibility] duration-200 ease-out motion-reduce:transition-none',
                isOpen
                  ? 'grid-rows-[1fr] opacity-100 visible'
                  : 'grid-rows-[0fr] opacity-0 invisible'
              )}
            >
              <div className="overflow-hidden">
                <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-slate-100 font-sans text-sm sm:text-[15px] text-[#475569] leading-[1.7]">
                  {item.content}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}