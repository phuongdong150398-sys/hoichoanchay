import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { MASCOT_OFFICIAL } from "@/data/branding";
import { PageHeader } from "@/components/ui/PageHeader";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Lộc Lọc – Mầm xanh của hòa bình | Vegan Food Fair 2027",
  description:
    "Câu chuyện linh vật Lộc Lọc lấy cảm hứng từ chiếc bánh bột lọc Quảng Bình – Quảng Trị, sứ giả nhỏ của lối sống xanh tại Hội chợ Ẩm thực Thuần chay — Vegan Food Fair 2027.",
  keywords: [
    "Linh vật Lộc Lọc",
    "Lộc Lọc – Mầm xanh của hòa bình",
    "Bánh bột lọc Quảng Bình – Quảng Trị",
    "Vegan Food Fair 2027",
  ],
  alternates: {
    canonical: "/linh-vat-loc-loc",
  },
};

export default function MascotStoryPage() {
  return (
    <>
      <PageHeader
        eyebrow={`${SITE_CONFIG.brand} • ${SITE_CONFIG.eventName}`}
        title={MASCOT_OFFICIAL.title}
        description="Linh vật chính thức đồng hành cùng Hội chợ Ẩm thực Thuần chay — Vegan Food Fair 2027"
      />

      <section className="bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-heading hover:text-forest-hover"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Quay lại trang chủ
          </Link>

          <div className="mt-8 grid items-start gap-10 lg:grid-cols-12">
            {/* Two Official Mascot Variants */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-3xl border-2 border-border-gold bg-white p-6 shadow-sm">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-cream p-3">
                  <Image
                    src={MASCOT_OFFICIAL.officialEventBadgeSrc}
                    alt={MASCOT_OFFICIAL.altEventBadge}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-contain"
                  />
                </div>
                <p className="mt-3 text-center text-xs font-semibold text-muted">
                  Phiên bản Linh vật Sự Kiện chính thức
                </p>
              </div>

              <div className="rounded-3xl border border-border-green bg-surface-green p-6 shadow-xs">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-white p-4">
                  <Image
                    src={MASCOT_OFFICIAL.officialStandaloneSrc}
                    alt={MASCOT_OFFICIAL.altStandalone}
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 35vw"
                    className="object-contain"
                  />
                </div>
                <p className="mt-3 text-center text-xs font-semibold text-heading">
                  Phiên bản Lộc Lọc đứng độc lập chào đón khách tham quan
                </p>
              </div>
            </div>

            {/* Official Story Content */}
            <div className="space-y-8 lg:col-span-7">
              <article className="rounded-3xl border border-border-green bg-white p-7 shadow-xs sm:p-10">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-border-gold bg-gold-soft px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-forest-dark">
                  Câu chuyện thương hiệu chính thức
                </span>
                <h2 className="mt-4 font-serif text-3xl font-bold text-heading sm:text-4xl">
                  {MASCOT_OFFICIAL.title}
                </h2>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {MASCOT_OFFICIAL.meaningHighlights.map((item) => (
                    <div
                      key={item.word}
                      className="rounded-2xl border border-border-gold bg-cream p-5"
                    >
                      <div className="flex items-center gap-2 font-serif text-2xl font-extrabold text-gold-dark">
                        <Sparkles className="h-5 w-5" aria-hidden="true" />
                        <span>{item.word}</span>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-ink">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 space-y-5 text-base leading-relaxed text-ink sm:text-lg">
                  {MASCOT_OFFICIAL.storyParagraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                <div className="bg-brand-gradient mt-8 rounded-2xl border border-gold/60 p-6 text-ivory">
                  {MASCOT_OFFICIAL.closingLines.map((line) => (
                    <p
                      key={line}
                      className="font-serif text-xl font-bold text-gold-light first:mb-1"
                    >
                      {line}
                    </p>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href="/lich-trinh"
                    className="btn-secondary-green inline-flex items-center gap-2 px-6 py-3 text-xs uppercase tracking-[0.14em]"
                  >
                    Xem lịch trình 3 ngày
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/dat-ve"
                    className="btn-primary-gold inline-flex items-center gap-2 px-6 py-3 text-xs uppercase tracking-[0.14em]"
                  >
                    Đặt vé Buffet 129K / 59K
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
