import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Calendar,
  Clock,
  Info,
  MapPin,
  Phone,
  Ticket,
} from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { BuffetMenuTabs } from "@/components/buffet/BuffetMenuTabs";
import { OFFICIAL_BUFFET_INFO } from "@/data/official-buffet";
import { SITE_CONFIG } from "@/config/site";
import { buildBuffetEventJsonLd } from "@/lib/seo/structured-data";

export const metadata: Metadata = {
  title: "Đại tiệc Buffet Thuần chay 40 món – Thực đơn & Giá vé",
  description:
    "Khám phá thực đơn Đại tiệc Buffet Thuần chay 40 món tại Bảo tàng Quảng Trị – 08 Hùng Vương, Đồng Hới (17h00 – 20h00, Thứ Bảy, 02/01/2027). Vé Người lớn 129.000 VNĐ, Vé Trẻ em 59.000 VNĐ.",
  keywords: [
    "Buffet chay Đồng Hới",
    "Đại tiệc Buffet Thuần chay",
    "Thực đơn Buffet thuần chay 40 món",
    "Vegan Food Fair 2027",
    "Genkan Vegan",
  ],
  alternates: {
    canonical: "/buffet-thuan-chay",
  },
  openGraph: {
    title: OFFICIAL_BUFFET_INFO.title,
    description: `${OFFICIAL_BUFFET_INFO.timeLabel} • ${OFFICIAL_BUFFET_INFO.venueLabel}. Vé Người lớn 129.000 VNĐ – Vé Trẻ em 59.000 VNĐ.`,
    images: [
      {
        url: "/images/official/official-buffet-menu-v2.webp",
        width: 582,
        height: 1024,
        alt: "Poster thực đơn Đại tiệc Buffet Thuần chay Vegan Food Fair 2027",
      },
    ],
  },
};

export default function BuffetMenuPage() {
  const jsonLd = buildBuffetEventJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageHeader
        eyebrow={`${OFFICIAL_BUFFET_INFO.timeLabel} • Vé đăng ký riêng`}
        title={OFFICIAL_BUFFET_INFO.title}
        description="Hội tụ hơn 40 món thuần chay kết hợp ẩm thực truyền thống Quảng Trị và món chay đặc sắc tại Bảo tàng Quảng Trị – 08 Hùng Vương, Đồng Hới."
      />

      {/* Hero Info + Visual Showcase */}
      <section className="border-b border-forest/10 bg-white py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-6 lg:col-span-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border-gold bg-surface-green">
                <Image
                  src="/images/activity-05-buffet-40-mon.jpg"
                  alt="Không gian bàn tiệc Buffet Thuần chay 40 món tại Vegan Food Fair 2027"
                  fill
                  sizes="(max-width: 1024px) 100vw, 25vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border-gold bg-surface-green">
                <Image
                  src="/images/gallery-03-buffet.jpg"
                  alt="Các món ăn thuần chay trình bày trang nhã tại Buffet chay Đồng Hới"
                  fill
                  sizes="(max-width: 1024px) 100vw, 25vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="rounded-2xl border border-border-gold bg-cream p-6 shadow-xs">
              <div className="space-y-3 text-sm text-ink">
                <p className="flex items-center gap-2.5">
                  <Calendar className="h-4 w-4 text-sage" aria-hidden="true" />
                  <strong>Thời gian:</strong> {OFFICIAL_BUFFET_INFO.timeLabel}
                </p>
                <p className="flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 text-sage" aria-hidden="true" />
                  <strong>Địa điểm:</strong> {OFFICIAL_BUFFET_INFO.venueLabel}
                </p>
                <p className="flex flex-wrap items-center gap-2">
                  <Clock className="h-4 w-4 text-sage" aria-hidden="true" />
                  <strong>Giá vé:</strong>
                  <span className="rounded-md bg-gold-soft px-2 py-0.5 font-bold text-price">
                    Người lớn 129.000 VNĐ
                  </span>
                  <span className="rounded-md bg-gold-soft px-2 py-0.5 font-bold text-price">
                    Trẻ em 59.000 VNĐ
                  </span>
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-3 border-t border-border-green pt-5">
                <Link
                  href="/dat-ve"
                  className="btn-primary-gold inline-flex items-center gap-2 px-5 py-3 text-xs uppercase tracking-wider"
                >
                  <Ticket className="h-4 w-4" aria-hidden="true" />
                  Đặt vé Buffet
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                {SITE_CONFIG.contact.hotlines.map((num) => (
                  <a
                    key={num}
                    href={`tel:${num.replace(/\s+/g, "")}`}
                    className="btn-secondary-green inline-flex items-center gap-2 px-4 py-3 text-xs"
                  >
                    <Phone className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                    {num}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl border-2 border-border-gold bg-cream p-4 shadow-xs sm:p-6">
              <div className="relative mx-auto aspect-[582/1024] max-h-[520px] w-full">
                <Image
                  src="/images/official/official-buffet-menu-v2.webp"
                  alt="Poster thực đơn chính thức Đại tiệc Buffet Thuần chay — Vegan Food Fair 2027"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-contain"
                />
              </div>
              <p className="mt-3 text-center text-xs text-muted">
                Poster thực đơn chính thức (tài liệu tham khảo) kèm linh vật{" "}
                <strong>Lộc Lọc</strong> — Chiếc bánh nhỏ, khát vọng xanh.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Structured HTML Menu */}
      <section id="thuc-don" className="bg-ivory py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-sage">
              Thực đơn chi tiết chính thức
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold text-heading sm:text-4xl">
              Danh sách món ăn Đại tiệc Buffet Thuần chay
            </h2>
            <p className="mt-2 text-sm text-muted">
              Hội chợ khu vực gian hàng vào cửa tự do; riêng khu vực Đại tiệc
              Buffet Thuần chay áp dụng vé tham dự từ 17h00 – 20h00 ngày
              02/01/2027.
            </p>
          </div>

          <BuffetMenuTabs />

          <div className="mt-8 flex items-start gap-3 border border-gold/60 bg-white p-5 text-xs leading-relaxed text-muted">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
            <p>{OFFICIAL_BUFFET_INFO.menuCountDiscrepancyNote}</p>
          </div>
        </div>
      </section>
    </>
  );
}
