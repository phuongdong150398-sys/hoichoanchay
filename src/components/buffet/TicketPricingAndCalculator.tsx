"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Calculator,
  Calendar,
  Expand,
  Leaf,
  MapPin,
  Minus,
  Phone,
  Plus,
  UtensilsCrossed,
} from "lucide-react";
import { OFFICIAL_BUFFET_INFO } from "@/data/official-buffet";
import { SITE_CONFIG } from "@/config/site";
import {
  ImageLightbox,
  type LightboxImageItem,
} from "@/components/ui/ImageLightbox";

export function TicketPricingAndCalculator() {
  const [adultCount, setAdultCount] = useState(2);
  const [childCount, setChildCount] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const adultPrice = OFFICIAL_BUFFET_INFO.adultTicket.priceVnd;
  const childPrice = OFFICIAL_BUFFET_INFO.childTicket.priceVnd;
  const totalVnd = adultCount * adultPrice + childCount * childPrice;

  const ticketLightboxItems: LightboxImageItem[] = [
    {
      id: "adult-ticket",
      title: "Mẫu vé người lớn — 129.000 VNĐ",
      subtitle: OFFICIAL_BUFFET_INFO.adultTicket.condition,
      description: `${OFFICIAL_BUFFET_INFO.timeLabel} • ${OFFICIAL_BUFFET_INFO.venueLabel}`,
      imageSrc: OFFICIAL_BUFFET_INFO.adultTicket.imageSrc,
      imageAlt: OFFICIAL_BUFFET_INFO.adultTicket.imageAlt,
      width: OFFICIAL_BUFFET_INFO.adultTicket.width,
      height: OFFICIAL_BUFFET_INFO.adultTicket.height,
      notice:
        "Mẫu vé tham khảo — không sử dụng thay thế vé điện tử hoặc vé giấy có mã số phát hành chính thức.",
    },
    {
      id: "child-ticket",
      title: "Mẫu vé trẻ em — 59.000 VNĐ",
      subtitle: OFFICIAL_BUFFET_INFO.childTicket.condition,
      description: `${OFFICIAL_BUFFET_INFO.timeLabel} • ${OFFICIAL_BUFFET_INFO.venueLabel}`,
      imageSrc: OFFICIAL_BUFFET_INFO.childTicket.imageSrc,
      imageAlt: OFFICIAL_BUFFET_INFO.childTicket.imageAlt,
      width: OFFICIAL_BUFFET_INFO.childTicket.width,
      height: OFFICIAL_BUFFET_INFO.childTicket.height,
      notice:
        "Mẫu vé tham khảo — không sử dụng thay thế vé điện tử hoặc vé giấy có mã số phát hành chính thức.",
    },
  ];

  const ticketCards = [
    {
      ...OFFICIAL_BUFFET_INFO.adultTicket,
      index: 0,
    },
    {
      ...OFFICIAL_BUFFET_INFO.childTicket,
      index: 1,
    },
  ];

  return (
    <div className="space-y-10">
      {/* 2 Official Ticket Cards */}
      <div className="grid gap-8 lg:grid-cols-2">
        {ticketCards.map((card) => (
          <article
            key={card.code}
            className="flex flex-col justify-between rounded-2xl border-2 border-gold/75 bg-white p-6 shadow-sm sm:p-8"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-gold pb-5">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-sage">
                    <Leaf className="h-3.5 w-3.5" aria-hidden="true" />
                    Đại tiệc Buffet Thuần chay
                  </span>
                  <h2 className="mt-1 font-serif text-3xl font-bold text-heading">
                    {card.title}
                  </h2>
                </div>
                <div className="rounded-xl border border-gold/70 bg-gold-soft px-4 py-2 text-right shadow-xs">
                  <p className="font-serif text-3xl font-extrabold text-price sm:text-4xl">
                    {card.priceVnd.toLocaleString("vi-VN")}đ
                  </p>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-forest-dark">
                    {card.perGuestNote}
                  </p>
                </div>
              </div>

              <ul className="mt-5 space-y-2.5 text-sm text-ink">
                <li className="flex items-start gap-2.5">
                  <Leaf
                    className="mt-0.5 h-4 w-4 shrink-0 text-sage"
                    aria-hidden="true"
                  />
                  <span className="font-medium">{card.condition}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Leaf
                    className="mt-0.5 h-4 w-4 shrink-0 text-sage"
                    aria-hidden="true"
                  />
                  <span>{card.perGuestNote}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Calendar
                    className="mt-0.5 h-4 w-4 shrink-0 text-forest"
                    aria-hidden="true"
                  />
                  <span>{card.timeLabel}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-forest"
                    aria-hidden="true"
                  />
                  <span>{OFFICIAL_BUFFET_INFO.venueLabel}</span>
                </li>
              </ul>

              <button
                type="button"
                onClick={() => setLightboxIndex(card.index)}
                className="group relative mt-6 block w-full cursor-pointer overflow-hidden rounded-xl border border-border-gold bg-cream p-2.5 transition-colors hover:border-gold focus-visible:outline-2 focus-visible:outline-forest"
              >
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src={card.imageSrc}
                    alt={card.imageAlt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-contain"
                  />
                </div>
                <span className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-heading group-hover:text-forest-hover">
                  <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                  Nhấn để phóng to mẫu vé chính thức
                </span>
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Price Calculator + Hotline Contact */}
      <div className="grid gap-8 rounded-2xl border-2 border-border-gold bg-cream p-6 shadow-sm sm:p-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="flex items-center gap-2 text-sage">
            <Calculator className="h-5 w-5" aria-hidden="true" />
            <span className="text-xs font-bold uppercase tracking-[0.18em]">
              Công cụ ước tính chi phí vé
            </span>
          </div>
          <h2 className="mt-2 font-serif text-2xl font-bold text-heading sm:text-3xl">
            Tính tổng tiền vé Buffet theo số lượng
          </h2>
          <p className="mt-1 text-xs text-muted">
            Chính sách dành cho trẻ dưới 3 tuổi sẽ theo hướng dẫn trực tiếp của
            Ban Tổ chức.
          </p>

          <div className="mt-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border-green bg-white p-4">
              <div>
                <p className="font-semibold text-heading">
                  Vé Người lớn (Cao từ 1,3m trở lên)
                </p>
                <p className="text-xs font-bold text-price">
                  {adultPrice.toLocaleString("vi-VN")} VNĐ / vé
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setAdultCount((c) => Math.max(0, c - 1))}
                  aria-label="Giảm số lượng vé người lớn"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-border-green bg-cream text-heading hover:bg-surface-green"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <input
                  type="number"
                  min={0}
                  max={100}
                  aria-label="Số lượng vé người lớn"
                  value={adultCount}
                  onChange={(e) =>
                    setAdultCount(
                      Math.max(0, Math.min(100, Number(e.target.value) || 0))
                    )
                  }
                  className="w-14 rounded-lg border border-border-green bg-white py-1.5 text-center text-sm font-bold text-ink"
                />
                <button
                  type="button"
                  onClick={() => setAdultCount((c) => Math.min(100, c + 1))}
                  aria-label="Tăng số lượng vé người lớn"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-border-green bg-cream text-heading hover:bg-surface-green"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border-green bg-white p-4">
              <div>
                <p className="font-semibold text-heading">
                  Vé Trẻ em (Từ đủ 3 tuổi, cao dưới 1,3m)
                </p>
                <p className="text-xs font-bold text-price">
                  {childPrice.toLocaleString("vi-VN")} VNĐ / vé
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setChildCount((c) => Math.max(0, c - 1))}
                  aria-label="Giảm số lượng vé trẻ em"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-border-green bg-cream text-heading hover:bg-surface-green"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <input
                  type="number"
                  min={0}
                  max={100}
                  aria-label="Số lượng vé trẻ em"
                  value={childCount}
                  onChange={(e) =>
                    setChildCount(
                      Math.max(0, Math.min(100, Number(e.target.value) || 0))
                    )
                  }
                  className="w-14 rounded-lg border border-border-green bg-white py-1.5 text-center text-sm font-bold text-ink"
                />
                <button
                  type="button"
                  onClick={() => setChildCount((c) => Math.min(100, c + 1))}
                  aria-label="Tăng số lượng vé trẻ em"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-border-green bg-cream text-heading hover:bg-surface-green"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-brand-gradient flex flex-col justify-between rounded-xl border border-gold/55 p-6 text-ivory sm:p-8 lg:col-span-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold">
              Tổng cộng tạm tính
            </p>
            <p className="mt-2 font-serif text-4xl font-bold text-gold-light">
              {totalVnd.toLocaleString("vi-VN")} VNĐ
            </p>
            <div className="mt-4 space-y-1 border-t border-gold/25 pt-4 text-xs text-ivory/90">
              <p>
                Người lớn: {adultCount} × 129.000 ={" "}
                {(adultCount * adultPrice).toLocaleString("vi-VN")} VNĐ
              </p>
              <p>
                Trẻ em: {childCount} × 59.000 ={" "}
                {(childCount * childPrice).toLocaleString("vi-VN")} VNĐ
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-3 border-t border-gold/25 pt-5">
            <p className="text-xs font-bold uppercase tracking-wider text-gold">
              Hotline hỗ trợ & đặt vé trực tiếp
            </p>
            <div className="flex flex-col gap-2.5 sm:flex-row lg:flex-col">
              {SITE_CONFIG.contact.hotlines.map((num) => (
                <a
                  key={num}
                  href={`tel:${num.replace(/\s+/g, "")}`}
                  className="btn-primary-gold inline-flex items-center justify-center gap-2 px-4 py-3 text-xs uppercase tracking-wider"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Gọi ngay: {num}
                </a>
              ))}
              <Link
                href="/buffet-thuan-chay"
                className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-gold/55 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-ivory transition-colors hover:bg-white/10"
              >
                <UtensilsCrossed className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                Khám phá thực đơn 40 món
              </Link>
            </div>
          </div>
        </div>
      </div>

      <ImageLightbox
        items={ticketLightboxItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(next) => setLightboxIndex(next)}
      />
    </div>
  );
}
