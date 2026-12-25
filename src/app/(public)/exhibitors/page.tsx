import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import {
  EXHIBITOR_CATEGORIES,
  EXHIBITOR_PREVIEW_SLOTS,
} from "@/data/event-content";
import { SITE_CONFIG } from "@/config/site";
import { Badge } from "@/components/ui/Badge";

export const metadata = {
  title: "Gian hàng & Sản phẩm xanh",
  description:
    "Không gian gian hàng tiêu chuẩn 3 × 3 m ẩm thực thuần chay, đặc sản Quảng Trị, sản phẩm OCOP và sản phẩm thân thiện môi trường.",
};

export default function ExhibitorsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Danh bạ gian hàng"
        title="Không gian Ẩm thực Thuần chay & Sản phẩm xanh"
        description="Hệ thống gian hàng tiêu chuẩn 3 × 3 m phân khu Nhóm A và Nhóm B dành cho ẩm thực thực vật, nông sản sạch, sản phẩm OCOP và tiêu dùng bền vững."
        isTentative
      />

      <section className="bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            {EXHIBITOR_CATEGORIES.map((cat) => (
              <div
                key={cat.id}
                className="rounded-2xl border border-border-gold bg-white p-7 shadow-xs"
              >
                <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-sage">
                  {cat.countLabel}
                </span>
                <h2 className="mt-2 font-serif text-xl font-bold text-heading">
                  {cat.name}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {cat.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <h2 className="font-serif text-2xl font-semibold text-ink sm:text-3xl">
                Phân khu gian hàng dự kiến
              </h2>
              <Link
                href={SITE_CONFIG.ctaLinks.exhibitor.href}
                className="btn-secondary-green inline-flex items-center gap-2 px-5 py-3 text-xs uppercase tracking-[0.12em]"
              >
                {SITE_CONFIG.ctaLinks.exhibitor.label}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {EXHIBITOR_PREVIEW_SLOTS.map((slot) => (
                <div
                  key={slot.id}
                  className="rounded-2xl border border-border-green bg-white p-6 shadow-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-forest">
                      {slot.boothLabel}
                    </span>
                    <Badge variant="tentative">Đang tiếp nhận</Badge>
                  </div>
                  <h3 className="mt-3 font-serif text-xl font-semibold text-ink">
                    {slot.name}
                  </h3>
                  <p className="mt-2 text-sm text-muted">{slot.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
