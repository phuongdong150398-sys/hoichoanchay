"use client";

import { useState } from "react";
import Image from "next/image";
import { Expand, FileCheck2 } from "lucide-react";
import { OFFICIAL_PUBLICATIONS } from "@/data/official-buffet";
import {
  ImageLightbox,
  type LightboxImageItem,
} from "@/components/ui/ImageLightbox";
import { Badge } from "@/components/ui/Badge";

export function OfficialPublicationsSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const lightboxItems: LightboxImageItem[] = OFFICIAL_PUBLICATIONS.map(
    (item) => ({
      id: item.id,
      title: item.title,
      subtitle: item.subtitle,
      description: item.description,
      imageSrc: item.imageSrc,
      imageAlt: item.imageAlt,
      width: item.width,
      height: item.height,
      notice: item.isSampleTicket
        ? "Lưu ý: Đây là mẫu vé minh họa chính thức, không sử dụng như vé điện tử có giá trị vào cửa."
        : undefined,
    })
  );

  return (
    <>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {OFFICIAL_PUBLICATIONS.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-border-gold bg-white p-4 text-left shadow-xs transition-all hover:border-gold hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
          >
            <div>
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-border-green bg-cream p-2">
                <Image
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <span className="btn-secondary-green absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[10px] uppercase tracking-wider opacity-95">
                  <Expand className="h-3 w-3" aria-hidden="true" />
                  Xem lớn
                </span>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-[0.12em] text-sage">
                  <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Ấn phẩm chính thức
                </span>
                {item.isSampleTicket && (
                  <Badge variant="tentative">Mẫu tham khảo</Badge>
                )}
              </div>

              <h3 className="mt-2 font-serif text-xl font-bold text-heading">
                {item.title}
              </h3>
              <p className="mt-1 text-xs font-semibold text-sage">
                {item.subtitle}
              </p>
            </div>

            <p className="mt-3 border-t border-border-green pt-3 text-xs leading-relaxed text-muted">
              {item.description}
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
