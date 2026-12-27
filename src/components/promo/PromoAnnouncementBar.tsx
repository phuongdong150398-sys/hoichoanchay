"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Sparkles, ArrowRight } from "lucide-react";
import { BUFFET_PROMO_CONFIG, isPromoActive } from "@/data/promotion";

export function PromoAnnouncementBar() {
  // Start with deterministic null on SSR & first client paint to prevent hydration mismatch,
  // then evaluate live expiry against Asia/Ho_Chi_Minh on mount.
  const [active, setActive] = useState<boolean | null>(null);

  useEffect(() => {
    setActive(isPromoActive());
    const id = setInterval(() => {
      setActive(isPromoActive());
    }, 30_000);
    return () => clearInterval(id);
  }, []);

  if (!active) return null;

  return (
    <div
      role="region"
      aria-label="Thông báo ưu đãi Buffet"
      className="bg-gold-gradient border-b border-gold-dark/40 px-3 py-2 text-forest-dark"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-4 gap-y-1 text-center text-xs font-bold sm:text-[13px]">
        <span className="inline-flex items-center gap-1.5">
          <Sparkles className="h-3.5 w-3.5 shrink-0 text-price" aria-hidden="true" />
          <span>{BUFFET_PROMO_CONFIG.shortBannerText}</span>
        </span>
        <Link
          href={BUFFET_PROMO_CONFIG.ctaHref}
          className="inline-flex items-center gap-1 rounded-full bg-forest-dark px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-gold-light transition-colors hover:bg-forest"
        >
          {BUFFET_PROMO_CONFIG.ctaLabel}
          <ArrowRight className="h-3 w-3" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
