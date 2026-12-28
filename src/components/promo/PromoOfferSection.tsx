"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock, ExternalLink, Info, Phone, Sparkles } from "lucide-react";
import { BUFFET_PROMO_CONFIG } from "@/data/promotion";
import { SITE_CONFIG } from "@/config/site";

interface PromoTimeLeft {
  active: boolean;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function computePromoCountdown(): PromoTimeLeft {
  const now = Date.now();
  const end = new Date(BUFFET_PROMO_CONFIG.endsAtIso).getTime();
  if (!BUFFET_PROMO_CONFIG.enabled || now >= end) {
    return { active: false, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  const diff = end - now;
  return {
    active: true,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export function PromoOfferSection() {
  const [time, setTime] = useState<PromoTimeLeft | null>(null);

  useEffect(() => {
    setTime(computePromoCountdown());
    const id = setInterval(() => {
      setTime(computePromoCountdown());
    }, 1000);
    return () => clearInterval(id);
  }, []);

  if (time && !time.active) {
    return null;
  }

  const blocks = time
    ? [
        { label: "Ngày", value: String(time.days).padStart(2, "0") },
        { label: "Giờ", value: String(time.hours).padStart(2, "0") },
        { label: "Phút", value: String(time.minutes).padStart(2, "0") },
        { label: "Giây", value: String(time.seconds).padStart(2, "0") },
      ]
    : [
        { label: "Ngày", value: "--" },
        { label: "Giờ", value: "--" },
        { label: "Phút", value: "--" },
        { label: "Giây", value: "--" },
      ];

  return (
    <section
      id="uu-dai"
      className="border-y border-border-gold bg-cream-gradient py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 rounded-2xl border-2 border-gold bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-border-gold bg-gold-soft px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-forest-dark">
              <Sparkles className="h-3.5 w-3.5 text-price" aria-hidden="true" />
              <span>Ưu đãi công bố trên Fanpage</span>
            </div>

            <h2 className="mt-4 font-serif text-3xl font-bold text-heading sm:text-4xl">
              {BUFFET_PROMO_CONFIG.title}
            </h2>
            <p className="mt-2 inline-flex items-center gap-2 text-sm font-bold text-price">
              <Clock className="h-4 w-4" aria-hidden="true" />
              Thời hạn: {BUFFET_PROMO_CONFIG.deadlineLabel} (giờ Việt Nam)
            </p>

            <p className="mt-4 text-sm leading-relaxed text-ink sm:text-base">
              {BUFFET_PROMO_CONFIG.summary}
            </p>

            {/* Countdown Blocks */}
            <div
              aria-label="Đếm ngược thời hạn ưu đãi Mua 5 tặng 1"
              className="mt-6 grid max-w-md grid-cols-4 gap-2.5 sm:gap-3"
            >
              {blocks.map((b) => (
                <div
                  key={b.label}
                  className="flex flex-col items-center rounded-xl border border-gold/60 bg-forest-dark px-2 py-2.5 text-center text-ivory"
                >
                  <span className="font-serif text-2xl font-bold text-gold sm:text-3xl">
                    {b.value}
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-ivory/85">
                    {b.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-start gap-2.5 rounded-r-xl border-l-4 border-gold bg-cream px-4 py-3 text-xs leading-relaxed text-muted">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-sage" aria-hidden="true" />
              <p>{BUFFET_PROMO_CONFIG.termsNotice}</p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              {SITE_CONFIG.contact.hotlines.map((num) => (
                <a
                  key={num}
                  href={`tel:${num.replace(/\s+/g, "")}`}
                  className="btn-primary-gold inline-flex items-center gap-2 px-5 py-3 text-xs uppercase tracking-wider"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Liên hệ đăng ký: {num}
                </a>
              ))}
              <Link
                href="/dat-ve"
                className="btn-secondary-green inline-flex items-center gap-2 px-5 py-3 text-xs uppercase tracking-wider"
              >
                Xem bảng giá 129k / 59k
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={BUFFET_PROMO_CONFIG.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-[10px] border border-border-green bg-cream px-4 py-3 text-xs font-bold text-heading hover:bg-surface-green"
              >
                Nguồn Fanpage
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-border-gold bg-cream p-3">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-forest-dark">
                <Image
                  src="/images/official/promo-mua-5-tang-1-v2.webp"
                  alt="Poster Ưu đãi đặc biệt Mua 5 tặng 1 — Đại tiệc Buffet Thuần chay hơn 40 món Vegan Food Fair 2027 (17h00 – 20h00 | 02/01/2027)"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-contain"
                />
              </div>
              <p className="mt-2.5 text-center text-xs text-muted">
                Vé Người lớn <strong>129.000đ</strong> • Vé Trẻ em{" "}
                <strong>59.000đ</strong> (giá chưa gồm ưu đãi nhóm).
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
