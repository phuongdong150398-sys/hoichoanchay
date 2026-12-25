import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="bg-brand-gradient border-t-2 border-gold/60 text-ivory">
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-24 sm:px-6 md:pb-16 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center rounded-xl border border-gold/55 bg-[#F4F0E5] px-3 py-1.5 shadow-xs"
            >
              <Image
                src="/images/logo-dark.png"
                alt={SITE_CONFIG.fullTitle}
                width={200}
                height={60}
                className="h-11 w-auto object-contain"
              />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-ivory/90">
              {SITE_CONFIG.theme} • {SITE_CONFIG.slogan}
            </p>
            <p className="mt-3 font-serif text-lg italic text-gold-light">
              &ldquo;{SITE_CONFIG.closingMessage}&rdquo;
            </p>
            <p className="mt-4 text-xs text-gold-soft/90">
              {SITE_CONFIG.admission}
            </p>
            <p className="mt-2 text-xs text-ivory/75">
              Đơn vị tổ chức: {SITE_CONFIG.organizer}
            </p>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
              Khám phá
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory/90">
              <li>
                <Link href="/lich-trinh" className="hover:text-gold">
                  Chương trình 03 ngày
                </Link>
              </li>
              <li>
                <Link href="/buffet-thuan-chay" className="hover:text-gold">
                  Thực đơn Buffet 40 món
                </Link>
              </li>
              <li>
                <Link href="/dat-ve" className="hover:text-gold">
                  Giá vé & Đặt vé Buffet
                </Link>
              </li>
              <li>
                <Link href="/so-do-gian-hang" className="hover:text-gold">
                  Sơ đồ gian hàng 3 × 3 m
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-gold">
                  Ấn phẩm chính thức & Thư viện
                </Link>
              </li>
              <li>
                <Link href="/tickets/lookup" className="hover:text-gold">
                  Tra cứu vé Buffet QR
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
              Liên hệ Ban Tổ chức
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-ivory/90">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span>{SITE_CONFIG.venue.shortAddress}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <div className="flex flex-wrap gap-x-2 gap-y-1">
                  {SITE_CONFIG.contact.hotlines.map((num, idx) => (
                    <a
                      key={num}
                      href={`tel:${num.replace(/\s+/g, "")}`}
                      className="font-semibold text-gold-light hover:text-gold"
                    >
                      {num}
                      {idx === 0 ? " –" : ""}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="hover:text-gold"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </li>
              <li className="pt-1 text-xs text-ivory/75">
                Fanpage: {SITE_CONFIG.contact.fanpageName}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-gold/25 pt-8 text-xs text-ivory/75 sm:flex-row sm:items-center">
          <p>
            © 2026–2027 {SITE_CONFIG.organizer}. Bảo lưu mọi quyền.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-gold">
              Chính sách bảo mật
            </Link>
            <Link href="/terms" className="hover:text-gold">
              Điều khoản tham gia
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
