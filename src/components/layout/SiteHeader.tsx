"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, Ticket } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { cn } from "@/lib/utils/cn";

const PROGRAM_SUBMENU = [
  { label: "Lịch trình 3 ngày & Khai mạc", href: "/lich-trinh" },
  { label: "Sáu hoạt động trọng điểm", href: "/activities" },
  { label: "Nghi thức Thắp sáng thịnh vượng", href: "/hoat-dong/ky-luc-ban-do-viet-nam-bang-banh-loc-chay" },
  { label: "Linh vật Lộc Lọc", href: "/linh-vat-loc-loc" },
  { label: "Sơ đồ hội chợ", href: "/so-do-hoi-cho" },
];

const BUFFET_SUBMENU = [
  { label: "Giới thiệu Đại tiệc", href: "/buffet-thuan-chay" },
  { label: "Thực đơn hơn 40 món", href: "/buffet-thuan-chay#thuc-don" },
  { label: "Giá vé (129k / 59k)", href: "/dat-ve" },
  { label: "Ưu đãi Mua 5 tặng 1", href: "/dat-ve#uu-dai" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<"program" | "buffet" | null>(
    null
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  const isProgramActive =
    pathname.startsWith("/lich-trinh") ||
    pathname.startsWith("/schedule") ||
    pathname.startsWith("/activities") ||
    pathname.startsWith("/hoat-dong") ||
    pathname.startsWith("/so-do-hoi-cho") ||
    pathname.startsWith("/so-do-gian-hang");

  const isBuffetActive =
    pathname.startsWith("/buffet-thuan-chay") ||
    pathname.startsWith("/dat-ve") ||
    pathname.startsWith("/register/buffet") ||
    pathname.startsWith("/dang-ky/buffet-40-mon");

  return (
    <header
      className={cn(
        "relative w-full border-b border-gold/45 transition-all duration-300",
        scrolled || mobileOpen
          ? "bg-forest-dark/98 text-ivory shadow-md backdrop-blur-md"
          : "bg-forest-dark/94 text-ivory backdrop-blur-sm"
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-gold/55 bg-[#F4F0E5] px-3 py-1.5 shadow-xs transition-transform hover:scale-[1.01] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
        >
          <Image
            src="/images/branding/logo-genkan-vegan.png"
            alt="GENKAN VEGAN — Hội chợ Ẩm thực Thuần chay 2027"
            width={134}
            height={50}
            priority
            className="h-9 w-auto object-contain sm:h-10"
          />
          <Image
            src="/images/branding/logo-vegan-food-fair.png"
            alt="Biểu tượng Vegan Food Fair 2027"
            width={36}
            height={36}
            priority
            className="hidden h-8 w-8 object-contain sm:block"
          />
        </Link>

        <nav
          aria-label="Điều hướng chính"
          className="hidden items-center gap-5 xl:gap-7 lg:flex"
        >
          <Link
            href="/"
            className={cn(
              "py-1 text-sm font-medium text-ivory transition-colors hover:text-gold",
              pathname === "/" && "border-b-2 border-gold font-semibold text-gold"
            )}
          >
            Trang chủ
          </Link>

          <Link
            href="/#gioi-thieu"
            className="py-1 text-sm font-medium text-ivory transition-colors hover:text-gold"
          >
            Giới thiệu
          </Link>

          {/* Chương trình Submenu */}
          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setOpenDropdown((prev) =>
                  prev === "program" ? null : "program"
                )
              }
              aria-expanded={openDropdown === "program"}
              className={cn(
                "inline-flex cursor-pointer items-center gap-1 py-1 text-sm font-medium text-ivory transition-colors hover:text-gold",
                isProgramActive &&
                  "border-b-2 border-gold font-semibold text-gold"
              )}
            >
              <span>Chương trình</span>
              <ChevronDown className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            </button>
            {openDropdown === "program" && (
              <div className="absolute left-0 mt-2 w-60 rounded-xl border border-border-gold bg-cream p-2 text-ink shadow-xl">
                {PROGRAM_SUBMENU.map((sub) => (
                  <Link
                    key={sub.href}
                    href={sub.href}
                    className="block rounded-lg px-3.5 py-2.5 text-xs font-semibold uppercase tracking-wider hover:bg-surface-green hover:text-heading"
                  >
                    {sub.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/gian-hang"
            className={cn(
              "py-1 text-sm font-medium text-ivory transition-colors hover:text-gold",
              (pathname === "/gian-hang" || pathname === "/exhibitors") &&
                "border-b-2 border-gold font-semibold text-gold"
            )}
          >
            Gian hàng
          </Link>

          {/* Buffet Submenu */}
          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setOpenDropdown((prev) => (prev === "buffet" ? null : "buffet"))
              }
              aria-expanded={openDropdown === "buffet"}
              className={cn(
                "inline-flex cursor-pointer items-center gap-1 py-1 text-sm font-medium text-ivory transition-colors hover:text-gold",
                isBuffetActive &&
                  "border-b-2 border-gold font-semibold text-gold"
              )}
            >
              <span>Buffet</span>
              <ChevronDown className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            </button>
            {openDropdown === "buffet" && (
              <div className="absolute left-0 mt-2 w-60 rounded-xl border border-border-gold bg-cream p-2 text-ink shadow-xl">
                {BUFFET_SUBMENU.map((sub) => (
                  <Link
                    key={sub.href}
                    href={sub.href}
                    className="block rounded-lg px-3.5 py-2.5 text-xs font-semibold uppercase tracking-wider hover:bg-surface-green hover:text-heading"
                  >
                    {sub.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/tin-tuc"
            className={cn(
              "py-1 text-sm font-medium text-ivory transition-colors hover:text-gold",
              (pathname.startsWith("/tin-tuc") || pathname.startsWith("/news")) &&
                "border-b-2 border-gold font-semibold text-gold"
            )}
          >
            Tin tức
          </Link>

          <Link
            href="/contact"
            className={cn(
              "py-1 text-sm font-medium text-ivory transition-colors hover:text-gold",
              pathname === "/contact" &&
                "border-b-2 border-gold font-semibold text-gold"
            )}
          >
            Liên hệ
          </Link>
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <Link
            href={SITE_CONFIG.ctaLinks.buffet.href}
            className="btn-primary-gold inline-flex items-center gap-1.5 px-5 py-2.5 text-xs uppercase tracking-[0.1em]"
          >
            <Ticket className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{SITE_CONFIG.ctaLinks.buffet.label}</span>
          </Link>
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
        <div className="max-h-[75vh] overflow-y-auto border-t border-gold/30 bg-forest-dark px-4 pb-6 pt-4 text-ivory lg:hidden">
          <nav aria-label="Menu di động" className="flex flex-col space-y-1">
            {SITE_CONFIG.navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="border-b border-gold/15 py-2.5 text-base font-medium text-ivory hover:text-gold"
              >
                {item.label}
              </Link>
            ))}
            <div className="border-b border-gold/15 py-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-gold">
                Lối tắt Chương trình & Sơ đồ
              </p>
              <div className="mt-1.5 flex flex-wrap gap-2">
                {PROGRAM_SUBMENU.map((sub) => (
                  <Link
                    key={sub.href}
                    href={sub.href}
                    className="rounded-lg border border-gold/30 bg-forest px-2.5 py-1 text-xs text-ivory"
                  >
                    {sub.label}
                  </Link>
                ))}
              </div>
            </div>
          </nav>

          <div className="mt-4 flex flex-col gap-2.5">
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
          </div>
        </div>
      )}
    </header>
  );
}
