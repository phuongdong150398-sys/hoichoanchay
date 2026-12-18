"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Calendar, MapPin, ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { CountdownTimer } from "@/components/hero/CountdownTimer";
import { LotusDivider } from "@/components/ui/HeritageOrnament";

export function HeroSection() {
  return (
    <section className="relative flex min-h-[94vh] items-center overflow-hidden bg-forest-dark pt-28 pb-20 text-white">
      {/* Static Cinematic Hero Banner Image */}
      <Image
        src="/images/hero-banner.jpg"
        alt="Không gian Lễ hội Ẩm thực Thuần chay GENKAN VEGAN — VEGAN FOOD FAIR 2027"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      {/* Editorial gradient overlay for crisp typography contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-forest-dark/92 via-forest-dark/70 to-forest-dark/30"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 border border-gold/25 sm:inset-6"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-forest-dark to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <div className="inline-flex items-center gap-3 border border-gold/40 bg-forest/70 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-gold backdrop-blur-sm">
            <span>{SITE_CONFIG.brand}</span>
            <span aria-hidden="true">•</span>
            <span>Quảng Trị 2027</span>
          </div>

          <h1 className="mt-6 font-serif text-5xl font-semibold leading-[1.04] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Hội chợ Ẩm thực Thuần chay 2027
          </h1>
          <p className="mt-2 text-xs font-semibold uppercase tracking-[0.26em] text-ivory/80">
            {SITE_CONFIG.fullTitle}
          </p>

          <LotusDivider tone="gold" className="my-5 justify-start" />

          <p className="font-serif text-2xl italic text-gold sm:text-3xl">
            {SITE_CONFIG.theme} — {SITE_CONFIG.slogan}
          </p>

          <div className="mt-6 flex flex-col gap-3 text-sm text-ivory/90 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-gold" aria-hidden="true" />
              <span className="font-medium">{SITE_CONFIG.dateRangeLabel}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <span>
                Bảo tàng Quảng Trị – đường Quang Trung, Quảng Trị
              </span>
            </div>
          </div>

          <p className="mt-3 text-xs uppercase tracking-[0.14em] text-ivory/75">
            {SITE_CONFIG.admission}
          </p>

          <div className="mt-8">
            <CountdownTimer />
          </div>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href={SITE_CONFIG.ctaLinks.schedule.href}
              className="inline-flex items-center justify-center gap-2.5 bg-gold px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-ivory"
            >
              {SITE_CONFIG.ctaLinks.schedule.label}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href={SITE_CONFIG.ctaLinks.boothMap.href}
              className="inline-flex items-center justify-center gap-2.5 border border-ivory/75 bg-forest/70 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-white backdrop-blur-sm transition-colors hover:bg-ivory hover:text-ink"
            >
              {SITE_CONFIG.ctaLinks.boothMap.label}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href={SITE_CONFIG.ctaLinks.visitor.href}
              className="inline-flex items-center justify-center gap-2.5 border border-gold/60 bg-forest-dark/60 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-gold transition-colors hover:bg-gold hover:text-ink"
            >
              {SITE_CONFIG.ctaLinks.visitor.label}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href={SITE_CONFIG.ctaLinks.buffet.href}
              className="inline-flex items-center justify-center gap-2.5 border border-gold/60 bg-transparent px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-gold transition-colors hover:bg-gold hover:text-ink"
            >
              {SITE_CONFIG.ctaLinks.buffet.label}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
