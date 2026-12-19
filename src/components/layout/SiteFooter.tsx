import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-gold/25 bg-forest-dark text-ivory">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Image
              src="/images/logo-light.png"
              alt={SITE_CONFIG.fullTitle}
              width={200}
              height={60}
              className="h-12 w-auto object-contain"
            />
            <p className="mt-4 text-sm leading-relaxed text-ivory/80">
              {SITE_CONFIG.theme} • {SITE_CONFIG.slogan}
            </p>
            <p className="mt-4 font-serif text-base italic text-gold">
              &ldquo;{SITE_CONFIG.closingMessage}&rdquo;
            </p>
            <p className="mt-6 text-xs text-ivory/65">
              Đơn vị tổ chức: {SITE_CONFIG.organizer}
            </p>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Khám phá
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory/85">
              <li>
                <Link href="/activities" className="hover:text-gold">
                  Hoạt động lễ hội
                </Link>
              </li>
              <li>
                <Link href="/lich-trinh" className="hover:text-gold">
                  Lịch trình 03 ngày
                </Link>
              </li>
              <li>
                <Link href="/so-do-gian-hang" className="hover:text-gold">
                  Sơ đồ gian hàng 3 × 3 m
                </Link>
              </li>
              <li>
                <Link href="/exhibitors" className="hover:text-gold">
                  Gian hàng & Sản phẩm xanh
                </Link>
              </li>
              <li>
                <Link href="/news" className="hover:text-gold">
                  Tin tức & Cập nhật
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-gold">
                  Thư viện hình ảnh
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
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Liên hệ Ban Tổ chức
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-ivory/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span>
                  {SITE_CONFIG.venue.name}, {SITE_CONFIG.venue.address}{" "}
                  <span className="text-xs text-gold/90">(Dự kiến)</span>
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span>
                  {SITE_CONFIG.contact.hotlines.join(" – ")}
                </span>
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

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-ivory/15 pt-8 text-xs text-ivory/65 sm:flex-row sm:items-center">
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
