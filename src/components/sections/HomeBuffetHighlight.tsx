"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Expand, Leaf, Phone, Sparkles } from "lucide-react";
import { OFFICIAL_BUFFET_INFO } from "@/data/official-buffet";
import { SITE_CONFIG } from "@/config/site";
import { ImageLightbox } from "@/components/ui/ImageLightbox";

export function HomeBuffetHighlight() {
  const [posterOpen, setPosterOpen] = useState(false);

  return (
    <section className="bg-brand-gradient border-y-2 border-gold/50 py-20 text-ivory sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold/60 bg-forest-dark/70 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-gold">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{OFFICIAL_BUFFET_INFO.timeLabel}</span>
          </div>

          <h2 className="mt-5 font-serif text-3xl font-semibold leading-tight text-ivory sm:text-4xl lg:text-5xl">
            Đại tiệc Buffet Thuần chay — hơn 40 món
          </h2>
          <p className="mt-3 font-serif text-xl italic text-gold-light">
            {OFFICIAL_BUFFET_INFO.slogan}
          </p>

          <p className="mt-6 text-base leading-relaxed text-ivory/90">
            Diễn ra từ <strong>17h00 – 20h00, Thứ Bảy, 02/01/2027</strong> tại{" "}
            <strong>{OFFICIAL_BUFFET_INFO.venueLabel}</strong>. Thực đơn hơn 40
            món đa dạng từ Khai vị, Món chính, Món nước, Nước uống đến Bánh ngọt
            – Tráng miệng kết hợp hương vị thuần chay Quảng Trị và hiện đại.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col items-start rounded-xl border-2 border-gold/75 bg-cream p-4 text-ink shadow-sm">
              <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-heading">
                <Leaf className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
                Vé Người lớn
              </p>
              <div className="mt-2 rounded-lg border border-gold/70 bg-gold-soft px-3 py-1">
                <p className="font-serif text-3xl font-extrabold text-price">
                  129.000đ
                </p>
              </div>
              <p className="mt-2 text-xs font-medium text-muted">
                Khách cao từ 1,3m trở lên • Mỗi vé 01 khách
              </p>
            </div>

            <div className="flex flex-col items-start rounded-xl border-2 border-gold/75 bg-cream p-4 text-ink shadow-sm">
              <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-heading">
                <Leaf className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
                Vé Trẻ em
              </p>
              <div className="mt-2 rounded-lg border border-gold/70 bg-gold-soft px-3 py-1">
                <p className="font-serif text-3xl font-extrabold text-price">
                  59.000đ
                </p>
              </div>
              <p className="mt-2 text-xs font-medium text-muted">
                Từ đủ 3 tuổi, cao dưới 1,3m • Mỗi vé 01 khách
              </p>
            </div>
          </div>

          <p className="mt-4 rounded-r-xl border-l-4 border-gold bg-forest-dark/65 px-4 py-3 text-xs leading-relaxed text-ivory/90">
            <strong className="text-gold">Lưu ý phân biệt:</strong> Khu vực 30
            gian hàng Hội chợ mở cửa tự do suốt 03 ngày. Riêng khu vực{" "}
            <strong>Đại tiệc Buffet Thuần chay — hơn 40 món</strong> áp dụng
            vé tham dự riêng.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/dat-ve"
              className="btn-primary-gold inline-flex items-center gap-2 px-7 py-3.5 text-xs uppercase tracking-[0.12em]"
            >
              Đặt vé Buffet
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/buffet-thuan-chay"
              className="inline-flex items-center gap-2 rounded-[10px] border border-gold/60 bg-forest-dark/60 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-ivory transition-colors hover:border-gold hover:bg-forest"
            >
              Khám phá thực đơn
            </Link>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-ivory/90">
            <span>Hotline hỗ trợ mua vé:</span>
            {SITE_CONFIG.contact.hotlines.map((num) => (
              <a
                key={num}
                href={`tel:${num.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-1.5 font-bold text-gold-light hover:text-gold hover:underline"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                {num}
              </a>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6">
          <button
            type="button"
            onClick={() => setPosterOpen(true)}
            className="group block w-full cursor-pointer rounded-2xl border-2 border-gold/65 bg-forest-dark/70 p-3 text-left shadow-xl transition-colors hover:border-gold focus-visible:outline-2 focus-visible:outline-gold"
          >
            <div className="relative mx-auto aspect-[684/1024] max-h-[540px] w-full">
              <Image
                src="/images/official/official-buffet-ticket-pricing-v2.webp"
                alt="Poster thông báo giá vé Đại tiệc Buffet Thuần chay 129.000 VNĐ và 59.000 VNĐ — Vegan Food Fair 2027"
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-contain"
              />
            </div>
            <div className="mt-3 flex items-center justify-between text-xs text-ivory/90">
              <span>Poster thông báo giá vé chính thức (nhấn để xem lớn)</span>
              <span className="inline-flex items-center gap-1 font-bold text-gold">
                <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                Phóng to
              </span>
            </div>
          </button>
        </div>
      </div>

      <ImageLightbox
        items={[
          {
            id: "home-buffet-pricing",
            title: "Poster thông báo giá vé Đại tiệc Buffet Thuần chay",
            subtitle: "Vé Người lớn 129.000 VNĐ • Vé Trẻ em 59.000 VNĐ",
            description: `${OFFICIAL_BUFFET_INFO.timeLabel} • ${OFFICIAL_BUFFET_INFO.venueLabel} • Hotline: 0989 631 186 – 0773 665 656`,
            imageSrc: "/images/official/official-buffet-ticket-pricing-v2.webp",
            imageAlt:
              "Poster thông báo giá vé Đại tiệc Buffet Thuần chay 129.000 VNĐ và 59.000 VNĐ — Vegan Food Fair 2027",
            width: 684,
            height: 1024,
          },
        ]}
        activeIndex={posterOpen ? 0 : null}
        onClose={() => setPosterOpen(false)}
        onNavigate={() => {}}
      />
    </section>
  );
}
