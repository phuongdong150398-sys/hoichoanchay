"use client";

import { useState } from "react";
import Image from "next/image";
import { Expand } from "lucide-react";
import { GALLERY_PREVIEW_ITEMS } from "@/data/event-content";
import { Badge } from "@/components/ui/Badge";
import {
  ImageLightbox,
  type LightboxImageItem,
} from "@/components/ui/ImageLightbox";

export function GallerySection({ limit }: { limit?: number }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const items = limit
    ? GALLERY_PREVIEW_ITEMS.slice(0, limit)
    : GALLERY_PREVIEW_ITEMS;

  const lightboxItems: LightboxImageItem[] = items.map((item) => ({
    id: item.id,
    title: item.title,
    subtitle: item.category,
    description: item.caption,
    imageSrc: item.imageSrc,
    imageAlt: item.title,
    width: 1200,
    height: 900,
    notice: item.isRealEventPhoto
      ? undefined
      : "Ảnh concept minh họa trước sự kiện.",
  }));

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className="group cursor-pointer rounded-2xl border border-border-green bg-white p-3 text-left shadow-xs transition-all hover:border-gold hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border-green bg-surface-green">
              <Image
                src={item.imageSrc}
                alt={item.title}
                fill
                loading="lazy"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <span className="btn-secondary-green absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center rounded-lg opacity-0 transition-opacity group-hover:opacity-100">
                <Expand className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
            <div className="mt-3 flex items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-sage">
                {item.category}
              </span>
              {!item.isRealEventPhoto && (
                <Badge variant="tentative">Ảnh concept</Badge>
              )}
            </div>
            <p className="mt-1 font-serif text-base font-bold text-heading">
              {item.title}
            </p>
          </button>
        ))}
      </div>

      <ImageLightbox
        items={lightboxItems}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={(next) => setActiveIndex(next)}
      />
    </>
  );
}
