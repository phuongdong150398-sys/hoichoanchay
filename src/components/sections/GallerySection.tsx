"use client";

import { useState } from "react";
import Image from "next/image";
import { X, Expand } from "lucide-react";
import { GALLERY_PREVIEW_ITEMS } from "@/data/event-content";
import type { GalleryItem } from "@/types/event";
import { Badge } from "@/components/ui/Badge";

export function GallerySection({ limit }: { limit?: number }) {
  const [selected, setSelected] = useState<GalleryItem | null>(null);
  const items = limit
    ? GALLERY_PREVIEW_ITEMS.slice(0, limit)
    : GALLERY_PREVIEW_ITEMS;

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelected(item)}
            className="group text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
          >
            <div className="relative aspect-[4/3] overflow-hidden border border-forest/15 bg-beige">
              <Image
                src={item.imageSrc}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <span className="absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center bg-forest text-white opacity-0 transition-opacity group-hover:opacity-100">
                <Expand className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
            <div className="mt-3 flex items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">
                {item.category}
              </span>
              {!item.isRealEventPhoto && (
                <Badge variant="tentative">Ảnh concept</Badge>
              )}
            </div>
          </button>
        ))}
      </div>

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-forest-dark/90 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative w-full max-w-3xl bg-ivory p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Đóng cửa sổ xem ảnh"
              className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center border border-forest/20 text-ink hover:bg-beige"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-sage">
              {selected.category}
            </span>
            <h3 className="mt-1 font-serif text-2xl font-semibold text-ink">
              {selected.title}
            </h3>

            <div className="relative mt-5 aspect-[16/10] overflow-hidden border border-forest/15">
              <Image
                src={selected.imageSrc}
                alt={selected.title}
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-cover"
              />
            </div>

            <p className="mt-4 text-sm text-muted">{selected.caption}</p>
          </div>
        </div>
      )}
    </>
  );
}
