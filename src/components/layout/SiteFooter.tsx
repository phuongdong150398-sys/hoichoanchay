import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, ExternalLink } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="bg-brand-gradient border-t-2 border-gold/60 text-ivory">
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-24 sm:px-6 md:pb-16 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link
              href="/"
              className="inline-flex flex-wrap items-center gap-3 rounded-xl border border-gold/55 bg-[#F4F0E5] px-3.5 py-2 shadow-xs"
            >
              <Image
                src="/images/branding/logo-genkan-vegan.png"
                alt="GENKAN VEGAN"
                width={140}
                height={52}
                className="h-9 w-auto object-contain"
              />
              <span className="h-6 w-px bg-forest/20" aria-hidden="true" />
              <Image
                src="/images/branding/logo-vegan-food-fair.png"
                alt="Biểu tượng Vegan Food Fair 2027"
                width={38}
                height={38}
                className="h-8 w-8 object-contain"
              />
              <span className="h-6 w-px bg-forest/20" aria-hidden="true" />
              <Image
                src="/images/branding/logo-thien-nguyen-vegan-group.png"
                alt="Thiện Nguyện VEGAN GROUP"
                width={96}
                height={56}
                className="h-9 w-auto object-contain"
              />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-ivory/90">
              {SITE_CONFIG.theme} • {SITE_CONFIG.slogan}
            </p>
            <p className="mt-3 font-serif text-lg italic text-gold-light">
              &ldquo;{SITE_CONFIG.mainMessage}&rdquo;
            </p>
            <p className="mt-4 text-xs text-gold-soft/90">
              {SITE_CONFIG.admission}
            </p>
            <div className="mt-3 space-y-1 text-xs text-ivory/80">
              <p>
                <strong>Đại diện tổ chức:</strong> {SITE_CONFIG.organizer}
              </p>
              <p>
                <strong>Đơn vị phối hợp:</strong> {SITE_CONFIG.coOrganizer}
              </p>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
              Khám phá
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory/90">
              <li>
                <Link href="/lich-trinh" className="hover:text-gold">
                  Lịch trình 03 ngày
                </Link>
              </li>
              <li>
                <Link href="/activities" className="hover:text-gold">
                  Sáu nhóm hoạt động trọng điểm
                </Link>
              </li>
              <li>
                <Link href="/linh-vat-loc-loc" className="hover:text-gold">
                  Lộc Lọc – Mầm xanh của hòa bình
                </Link>
              </li>
              <li>
                <Link href="/so-do-hoi-cho" className="hover:text-gold">
                  Sơ đồ hội chợ
                </Link>
              </li>
              <li>
                <Link href="/gian-hang" className="hover:text-gold">
                  Danh sách gian hàng
                </Link>
              </li>
              <li>
                <Link href="/buffet-thuan-chay" className="hover:text-gold">
                  Đại tiệc Buffet hơn 40 món
                </Link>
              </li>
              <li>
                <Link href="/dat-ve" className="hover:text-gold">
                  Giá vé & Ưu đãi Mua 5 tặng 1
                </Link>
              </li>
              <li>
                <Link href="/tin-tuc" className="hover:text-gold">
                  Tin tức sự kiện
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-gold">
                  Thư viện hình ảnh & Ấn phẩm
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
              <li className="pt-1 text-xs text-ivory/80">
                <a
                  href={SITE_CONFIG.facebookPageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-gold-light hover:text-gold hover:underline"
                >
                  Fanpage: {SITE_CONFIG.contact.fanpageName}
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-gold/25 pt-8 text-xs text-ivory/75 sm:flex-row sm:items-center">
          <p>
            © 2026–2027 {SITE_CONFIG.organizer} • Phối hợp: {SITE_CONFIG.coOrganizer}.
          </p>
          <div className="flex gap-6">
            <Link href="/tickets/lookup" className="hover:text-gold">
              Tra cứu vé QR
            </Link>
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
