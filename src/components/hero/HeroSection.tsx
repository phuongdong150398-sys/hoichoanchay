"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Calendar, MapPin, ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { CountdownTimer } from "@/components/hero/CountdownTimer";
import { LeafAccent, LotusDivider } from "@/components/ui/HeritageOrnament";

export function HeroSection() {
  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-forest-dark pt-36 pb-20 text-ivory">
      {/* Static Cinematic Hero Banner Image */}
      <Image
        src="/images/hero-banner.jpg"
        alt="Không gian Lễ hội Ẩm thực Thuần chay GENKAN VEGAN — VEGAN FOOD FAIR 2027"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      {/* Official Green Brand Overlay */}
      <div
        aria-hidden="true"
        className="bg-hero-overlay pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-2xl border border-gold/30 sm:inset-6"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-forest-dark/90 to-transparent"
      />
      <LeafAccent className="pointer-events-none absolute top-28 right-8 hidden h-10 w-14 opacity-70 lg:block" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2.5 rounded-full border border-gold/55 bg-forest-dark/80 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-gold backdrop-blur-sm">
            <span>{SITE_CONFIG.brand}</span>
            <span aria-hidden="true">•</span>
            <span>{SITE_CONFIG.eventName}</span>
          </div>

          <h1 className="mt-6 font-serif text-5xl font-semibold leading-[1.05] tracking-tight text-ivory sm:text-6xl lg:text-7xl">
            Hội chợ Ẩm thực Thuần chay
          </h1>
          <p className="mt-3 text-sm font-bold uppercase tracking-[0.2em] text-gold">
            {SITE_CONFIG.eventName} • {SITE_CONFIG.mainMessage}
          </p>

          <LotusDivider tone="gold" className="my-5 justify-start" />

          <p className="font-serif text-2xl italic text-gold-light sm:text-3xl">
            {SITE_CONFIG.theme}
          </p>

          <div className="mt-6 flex flex-col gap-3 text-sm text-ivory sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-gold" aria-hidden="true" />
              <span className="font-semibold">{SITE_CONFIG.dateRangeLabel}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <span className="font-medium">{SITE_CONFIG.venue.shortAddress}</span>
            </div>
          </div>

          <p className="mt-3 text-xs font-medium uppercase tracking-[0.14em] text-gold-soft">
            {SITE_CONFIG.admission}
          </p>

          <div className="mt-8">
            <CountdownTimer />
          </div>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href={SITE_CONFIG.ctaLinks.buffet.href}
              className="btn-primary-gold inline-flex items-center justify-center gap-2 px-7 py-3.5 text-xs uppercase tracking-[0.12em]"
            >
              {SITE_CONFIG.ctaLinks.buffet.label}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href={SITE_CONFIG.ctaLinks.schedule.href}
              className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-gold/65 bg-forest-dark/70 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-ivory backdrop-blur-sm transition-colors hover:border-gold hover:bg-forest"
            >
              {SITE_CONFIG.ctaLinks.schedule.label}
              <ArrowRight className="h-4 w-4 text-gold" aria-hidden="true" />
            </Link>
            <Link
              href={SITE_CONFIG.ctaLinks.buffetMenu.href}
              className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-ivory/45 bg-transparent px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-ivory transition-colors hover:border-gold hover:text-gold"
            >
              {SITE_CONFIG.ctaLinks.buffetMenu.label}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href={SITE_CONFIG.ctaLinks.venueMap.href}
              className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-ivory/45 bg-transparent px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-ivory transition-colors hover:border-gold hover:text-gold"
            >
              {SITE_CONFIG.ctaLinks.venueMap.label}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
