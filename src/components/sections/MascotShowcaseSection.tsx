"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Expand, Sparkles } from "lucide-react";
import { MASCOT_OFFICIAL } from "@/data/branding";
import { Badge } from "@/components/ui/Badge";
import { ImageLightbox } from "@/components/ui/ImageLightbox";

export function MascotShowcaseSection() {
  const [activeLightbox, setActiveLightbox] = useState<number | null>(null);

  const lightboxItems = [
    {
      id: "mascot-event-badge",
      title: MASCOT_OFFICIAL.title,
      subtitle: "Phiên bản chính thức kèm bảng tên Linh Vật Sự Kiện",
      description: MASCOT_OFFICIAL.storyParagraphs[0],
      imageSrc: MASCOT_OFFICIAL.officialEventBadgeSrc,
      imageAlt: MASCOT_OFFICIAL.altEventBadge,
      width: 921,
      height: 682,
    },
    {
      id: "mascot-standalone",
      title: "Linh vật Lộc Lọc — Phiên bản độc lập",
      subtitle: MASCOT_OFFICIAL.slogan,
      description: MASCOT_OFFICIAL.storyParagraphs[1],
      imageSrc: MASCOT_OFFICIAL.officialStandaloneSrc,
      imageAlt: MASCOT_OFFICIAL.altStandalone,
      width: 815,
      height: 1017,
    },
  ];

  return (
    <section
      id="linh-vat-loc-loc"
      className="border-y border-border-green bg-surface-green py-20"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <button
            type="button"
            onClick={() => setActiveLightbox(0)}
            className="group block w-full cursor-pointer rounded-3xl border-2 border-border-gold bg-cream p-5 text-left shadow-sm transition-all hover:border-gold hover:shadow-md focus-visible:outline-2 focus-visible:outline-forest"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-gradient-to-b from-white to-cream p-2">
              <Image
                src={MASCOT_OFFICIAL.officialEventBadgeSrc}
                alt={MASCOT_OFFICIAL.altEventBadge}
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-contain p-2 transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>
            <div className="mt-3 flex items-center justify-between text-xs text-muted">
              <span className="font-semibold text-heading">
                Linh vật chính thức Lộc Lọc
              </span>
              <span className="inline-flex items-center gap-1 font-bold text-heading">
                <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                Xem chi tiết ảnh
              </span>
            </div>
          </button>
        </div>

        <div className="lg:col-span-7">
          <Badge variant="gold">Linh vật sự kiện chính thức</Badge>
          <h2 className="mt-4 font-serif text-3xl font-bold text-heading sm:text-4xl">
            {MASCOT_OFFICIAL.title}
          </h2>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {MASCOT_OFFICIAL.meaningHighlights.map((item) => (
              <div
                key={item.word}
                className="rounded-2xl border border-border-gold bg-white p-4 shadow-xs"
              >
                <div className="inline-flex items-center gap-1.5 font-serif text-lg font-extrabold text-heading">
                  <Sparkles className="h-4 w-4 text-gold-dark" aria-hidden="true" />
                  <span className="text-gold-dark">{item.word}</span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-ink/90 sm:text-sm">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-5 space-y-3 text-sm leading-relaxed text-ink sm:text-base">
            <p>{MASCOT_OFFICIAL.storyParagraphs[0]}</p>
            <p>{MASCOT_OFFICIAL.storyParagraphs[2]}</p>
          </div>

          <blockquote className="mt-4 rounded-2xl border-l-4 border-gold bg-white/90 px-5 py-3.5 text-sm italic leading-relaxed text-heading shadow-xs">
            &ldquo;{MASCOT_OFFICIAL.storyParagraphs[3]}&rdquo;
          </blockquote>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/linh-vat-loc-loc"
              className="btn-primary-gold inline-flex items-center gap-2 px-6 py-3 text-xs uppercase tracking-[0.12em]"
            >
              Đọc câu chuyện Lộc Lọc
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link
              href="/dat-ve"
              className="btn-secondary-green inline-flex items-center gap-2 px-5 py-3 text-xs uppercase tracking-[0.12em]"
            >
              Đặt vé Buffet
            </Link>
          </div>
        </div>
      </div>

      <ImageLightbox
        items={lightboxItems}
        activeIndex={activeLightbox}
        onClose={() => setActiveLightbox(null)}
        onNavigate={(next) => setActiveLightbox(next)}
      />
    </section>
  );
}
