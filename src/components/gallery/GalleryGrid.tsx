'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { GalleryItem } from '@/data/galleryData';
import ImageLightbox from './ImageLightbox';
import { Maximize2 } from 'lucide-react';
import Card3DTilt from '@/components/animations/Card3DTilt';
import ScrollReveal from '@/components/animations/ScrollReveal';

interface GalleryGridProps {
  items: GalleryItem[];
}

export default function GalleryGrid({ items }: GalleryGridProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const currentItem = selectedIndex !== null ? items[selectedIndex] : null;

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item, idx) => (
          <ScrollReveal key={item.id} delay={idx * 0.05} direction="up" className="h-full">
            <Card3DTilt maxTilt={8} glare={true} className="h-full">
              <div
                onClick={() => setSelectedIndex(idx)}
                className="group relative aspect-[4/3] rounded-3xl overflow-hidden bg-slate-100 border border-slate-200/80 shadow-sm hover:shadow-2xl hover:border-[#F5B83D]/60 transition-all duration-500 cursor-pointer h-full"
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061D35]/90 via-[#061D35]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-[#F5B83D] mb-1">
                    {item.category}
                  </span>
                  <h3 className="font-heading font-bold text-white text-base leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-300 line-clamp-1 mt-1">
                    {item.caption}
                  </p>
                  <div className="absolute top-4 right-4 p-2.5 rounded-xl bg-white/20 hover:bg-[#F5B83D] hover:text-[#061D35] backdrop-blur-md text-white transition-colors duration-200 shadow-md">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </Card3DTilt>
          </ScrollReveal>
        ))}
      </div>

      <ImageLightbox
        item={currentItem}
        isOpen={selectedIndex !== null}
        onClose={() => setSelectedIndex(null)}
        onPrev={() =>
          setSelectedIndex((prev) =>
            prev === null ? null : (prev - 1 + items.length) % items.length
          )
        }
        onNext={() =>
          setSelectedIndex((prev) =>
            prev === null ? null : (prev + 1) % items.length
          )
        }
        currentIndex={selectedIndex ?? 0}
        totalCount={items.length}
      />
    </>
  );
}
