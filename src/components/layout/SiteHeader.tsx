"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, Ticket } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { cn } from "@/lib/utils/cn";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [regMenuOpen, setRegMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setRegMenuOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b border-gold/45 transition-all duration-300",
        scrolled || mobileOpen
          ? "bg-forest-dark/98 text-ivory shadow-md backdrop-blur-md"
          : "bg-forest-dark/92 text-ivory backdrop-blur-sm"
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex shrink-0 items-center rounded-xl border border-gold/55 bg-[#F4F0E5] px-2.5 py-1 shadow-xs transition-transform hover:scale-[1.01] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
        >
          <Image
            src="/images/logo-dark.png"
            alt={SITE_CONFIG.fullTitle}
            width={168}
            height={50}
            priority
            className="h-10 w-auto object-contain sm:h-11"
          />
        </Link>

        <nav
          aria-label="Điều hướng chính"
          className="hidden items-center gap-5 xl:gap-7 lg:flex"
        >
          {SITE_CONFIG.navLinks.map((item) => {
            const isActive =
              item.href !== "/#gioi-thieu" && pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "py-1 text-sm font-medium text-ivory transition-colors hover:text-gold",
                  isActive &&
                    "border-b-2 border-gold font-semibold text-gold"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <Link
            href={SITE_CONFIG.ctaLinks.buffet.href}
            className="btn-primary-gold inline-flex items-center gap-1.5 px-4 py-2.5 text-xs uppercase tracking-[0.1em]"
          >
            <Ticket className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{SITE_CONFIG.ctaLinks.buffet.label}</span>
          </Link>

          <div className="relative">
            <button
              type="button"
              onClick={() => setRegMenuOpen((prev) => !prev)}
              aria-expanded={regMenuOpen}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-[10px] border border-gold/50 bg-forest px-3.5 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-ivory transition-colors hover:border-gold hover:bg-forest-hover"
            >
              <span>Đăng ký</span>
              <ChevronDown className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            </button>

            {regMenuOpen && (
              <div className="absolute right-0 mt-2 w-60 rounded-xl border border-border-gold bg-cream p-2 text-ink shadow-xl">
                <Link
                  href={SITE_CONFIG.ctaLinks.buffet.href}
                  className="block rounded-lg px-3.5 py-2.5 text-xs font-bold uppercase tracking-wider text-heading hover:bg-surface-green"
                >
                  {SITE_CONFIG.ctaLinks.buffet.label}
                </Link>
                <Link
                  href={SITE_CONFIG.ctaLinks.buffetMenu.href}
                  className="block rounded-lg px-3.5 py-2.5 text-xs font-semibold uppercase tracking-wider hover:bg-surface-green"
                >
                  {SITE_CONFIG.ctaLinks.buffetMenu.label}
                </Link>
                <Link
                  href={SITE_CONFIG.ctaLinks.exhibitor.href}
                  className="block rounded-lg px-3.5 py-2.5 text-xs font-semibold uppercase tracking-wider hover:bg-surface-green"
                >
                  {SITE_CONFIG.ctaLinks.exhibitor.label}
                </Link>
                <Link
                  href={SITE_CONFIG.ctaLinks.visitor.href}
                  className="block rounded-lg px-3.5 py-2.5 text-xs font-semibold uppercase tracking-wider hover:bg-surface-green"
                >
                  {SITE_CONFIG.ctaLinks.visitor.label}
                </Link>
              </div>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Đóng menu" : "Mở menu"}
          aria-expanded={mobileOpen}
          className="inline-flex items-center justify-center rounded-lg border border-gold/40 p-2 text-ivory hover:text-gold lg:hidden"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-gold/30 bg-forest-dark px-4 pb-6 pt-4 text-ivory lg:hidden">
          <nav aria-label="Menu di động" className="flex flex-col space-y-2">
            {SITE_CONFIG.navLinks.map((item) => {
              const isActive =
                item.href !== "/#gioi-thieu" && pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "border-b border-gold/15 py-2.5 text-base font-medium text-ivory hover:text-gold",
                    isActive && "font-semibold text-gold"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-5 flex flex-col gap-2.5">
            <Link
              href={SITE_CONFIG.ctaLinks.buffet.href}
              className="btn-primary-gold px-4 py-3 text-center text-xs uppercase tracking-[0.12em]"
            >
              {SITE_CONFIG.ctaLinks.buffet.label}
            </Link>
            <Link
              href={SITE_CONFIG.ctaLinks.buffetMenu.href}
              className="rounded-[10px] border border-gold/55 bg-forest px-4 py-3 text-center text-xs font-semibold uppercase tracking-[0.12em] text-ivory"
            >
              {SITE_CONFIG.ctaLinks.buffetMenu.label}
            </Link>
            <Link
              href={SITE_CONFIG.ctaLinks.exhibitor.href}
              className="rounded-[10px] border border-ivory/35 bg-forest-dark px-4 py-3 text-center text-xs font-semibold uppercase tracking-[0.12em] text-ivory"
            >
              {SITE_CONFIG.ctaLinks.exhibitor.label}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
