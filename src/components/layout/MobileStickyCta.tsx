"use client";

import Link from "next/link";
import { Phone, Ticket, UtensilsCrossed } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

export function MobileStickyCta() {
  const primaryPhone = SITE_CONFIG.contact.hotlines[0].replace(/\s+/g, "");

  return (
    <div
      aria-label="Thanh hành động nhanh"
      className="fixed inset-x-0 bottom-0 z-40 border-t-2 border-gold/60 bg-forest-dark/96 px-2 py-2 text-ivory shadow-lg backdrop-blur-md md:hidden"
    >
      <div className="grid grid-cols-3 gap-1.5">
        <a
          href={`tel:${primaryPhone}`}
          className="flex items-center justify-center gap-1 rounded-[10px] border border-gold/45 bg-forest px-1.5 py-2.5 text-[11px] font-semibold tracking-tight text-ivory transition-colors hover:bg-forest-hover"
        >
          <Phone className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
          <span className="whitespace-nowrap">Gọi hotline</span>
        </a>
        <Link
          href="/buffet-thuan-chay"
          className="flex items-center justify-center gap-1 rounded-[10px] border border-gold/45 bg-forest px-1.5 py-2.5 text-[11px] font-semibold tracking-tight text-ivory transition-colors hover:bg-forest-hover"
        >
          <UtensilsCrossed
            className="h-3.5 w-3.5 shrink-0 text-gold"
            aria-hidden="true"
          />
          <span className="whitespace-nowrap">Xem thực đơn</span>
        </Link>
        <Link
          href="/dat-ve"
          className="btn-primary-gold flex items-center justify-center gap-1 px-1.5 py-2.5 text-[11px] tracking-tight"
        >
          <Ticket className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="whitespace-nowrap">Đặt vé Buffet</span>
        </Link>
      </div>
    </div>
  );
}
