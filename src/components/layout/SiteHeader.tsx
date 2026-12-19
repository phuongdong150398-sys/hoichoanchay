"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { cn } from "@/lib/utils/cn";

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [regMenuOpen, setRegMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setRegMenuOpen(false);
  }, [pathname]);

  const solidHeader = !isHome || scrolled || mobileOpen;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        solidHeader
          ? "border-b border-forest/10 bg-ivory/95 text-ink backdrop-blur-md shadow-xs"
          : "bg-gradient-to-b from-forest-dark/75 to-transparent text-white"
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-3 leading-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
        >
          <Image
            src={solidHeader ? "/images/logo-dark.png" : "/images/logo-light.png"}
            alt={SITE_CONFIG.fullTitle}
            width={180}
            height={54}
            priority
            className="h-11 w-auto object-contain sm:h-12"
          />
        </Link>

        <nav
          aria-label="Điều hướng chính"
          className="hidden items-center gap-7 lg:flex"
        >
          {SITE_CONFIG.navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-gold",
                pathname === item.href && "text-gold font-semibold"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <div className="relative">
            <button
              type="button"
              onClick={() => setRegMenuOpen((prev) => !prev)}
              aria-expanded={regMenuOpen}
              className="inline-flex items-center gap-2 bg-forest px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-forest-dark border border-gold/40"
            >
              Đăng ký tham gia
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            {regMenuOpen && (
              <div className="absolute right-0 mt-2 w-64 border border-forest/15 bg-ivory p-2 text-ink shadow-xl">
                <Link
                  href={SITE_CONFIG.ctaLinks.exhibitor.href}
                  className="block px-3.5 py-2.5 text-xs font-semibold uppercase tracking-wider hover:bg-beige"
                >
                  {SITE_CONFIG.ctaLinks.exhibitor.label}
                </Link>
                <Link
                  href={SITE_CONFIG.ctaLinks.buffet.href}
                  className="block px-3.5 py-2.5 text-xs font-semibold uppercase tracking-wider hover:bg-beige"
                >
                  {SITE_CONFIG.ctaLinks.buffet.label}
                </Link>
                <Link
                  href={SITE_CONFIG.ctaLinks.visitor.href}
                  className="block px-3.5 py-2.5 text-xs font-semibold uppercase tracking-wider hover:bg-beige"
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
          className="inline-flex items-center justify-center p-2 lg:hidden"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-forest/10 bg-ivory px-4 pb-6 pt-4 text-ink lg:hidden">
          <nav aria-label="Menu di động" className="flex flex-col space-y-3">
            {SITE_CONFIG.navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="border-b border-forest/10 py-2 text-base font-medium"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-5 flex flex-col gap-2.5">
            <Link
              href={SITE_CONFIG.ctaLinks.exhibitor.href}
              className="bg-forest px-4 py-3 text-center text-xs font-semibold uppercase tracking-[0.14em] text-white"
            >
              {SITE_CONFIG.ctaLinks.exhibitor.label}
            </Link>
            <Link
              href={SITE_CONFIG.ctaLinks.buffet.href}
              className="border border-forest bg-ivory px-4 py-3 text-center text-xs font-semibold uppercase tracking-[0.14em] text-forest"
            >
              {SITE_CONFIG.ctaLinks.buffet.label}
            </Link>
            <Link
              href={SITE_CONFIG.ctaLinks.visitor.href}
              className="border border-gold bg-gold/20 px-4 py-3 text-center text-xs font-semibold uppercase tracking-[0.14em] text-ink"
            >
              {SITE_CONFIG.ctaLinks.visitor.label}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
