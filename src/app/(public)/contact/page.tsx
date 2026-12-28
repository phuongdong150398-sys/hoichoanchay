import { Mail, MapPin, Phone, ExternalLink } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { SITE_CONFIG } from "@/config/site";

export const metadata = {
  title: "Liên hệ Ban Tổ chức",
  description:
    "Thông tin liên hệ chính thức của Ban Tổ chức Vegan Food Fair 2027 — Công ty TNHH TM&DV Genkan Vegan.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Kết nối với chúng tôi"
        title="Liên hệ Ban Tổ chức"
        description={`Đại diện tổ chức: ${SITE_CONFIG.organizer}`}
      />

      <section className="bg-ivory py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-border-gold bg-white p-7 shadow-xs">
              <h2 className="font-serif text-2xl font-bold text-heading">
                Thông tin chính thức
              </h2>
              <ul className="mt-6 space-y-5 text-sm">
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 text-forest" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-muted">
                      Hotline
                    </p>
                    <div className="mt-0.5 flex flex-wrap gap-x-3 gap-y-1 font-semibold text-ink">
                      {SITE_CONFIG.contact.hotlines.map((num, idx) => (
                        <a
                          key={num}
                          href={`tel:${num.replace(/\s+/g, "")}`}
                          className="text-forest hover:underline"
                        >
                          {num}
                          {idx === 0 ? " –" : ""}
                        </a>
                      ))}
                    </div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 text-forest" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-muted">
                      Email
                    </p>
                    <a
                      href={`mailto:${SITE_CONFIG.contact.email}`}
                      className="mt-0.5 font-semibold text-forest hover:underline"
                    >
                      {SITE_CONFIG.contact.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 text-forest" />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-muted">
                      Địa điểm tổ chức
                    </p>
                    <p className="mt-0.5 font-semibold text-ink">
                      {SITE_CONFIG.venue.name}
                    </p>
                    <p className="text-muted">{SITE_CONFIG.venue.address}</p>
                  </div>
                </li>
              </ul>

              <div className="mt-6 border-t border-forest/10 pt-5 text-xs text-muted">
                Fanpage:{" "}
                <strong className="text-ink">
                  {SITE_CONFIG.contact.fanpageName}
                </strong>
              </div>

              <a
                href={SITE_CONFIG.venue.mapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary-green mt-6 inline-flex items-center gap-2 px-5 py-3 text-xs uppercase tracking-[0.12em]"
              >
                Chỉ đường Google Maps
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="h-full min-h-[380px] rounded-2xl border-2 border-border-gold bg-white p-3 shadow-xs">
              <iframe
                title="Bản đồ Bảo tàng Quảng Trị"
                src="https://www.google.com/maps?q=B%E1%BA%A3o+t%C3%A0ng+Qu%E1%BA%A3ng+Tr%E1%BB%8B,+08+H%C3%B9ng+V%C6%B0%C6%A1ng,+%C4%90%E1%BB%93ng+H%E1%BB%9Bi&output=embed"
                className="h-full min-h-[360px] w-full rounded-xl border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
