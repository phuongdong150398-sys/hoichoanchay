"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Info, MapPin, Search, Store } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { EXHIBITOR_CATEGORIES } from "@/data/event-content";
import { cn } from "@/lib/utils/cn";

export interface PublicExhibitorEntry {
  id: string;
  brandName: string;
  boothCode: string;
  category: string;
  description: string;
  locationLabel: string;
  contactPublic?: string | null;
  logoUrl?: string | null;
  imageUrl?: string | null;
}

const FILTER_TABS = [
  "Tất cả",
  "Ẩm thực thuần chay",
  "Sản phẩm xanh",
  "OCOP",
  "Đặc sản địa phương",
  "Sản phẩm khác",
] as const;

export function ExhibitorDirectoryClient({
  exhibitors,
}: {
  exhibitors: PublicExhibitorEntry[];
}) {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("Tất cả");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return exhibitors.filter((item) => {
      if (activeCategory !== "Tất cả") {
        const cat = item.category.toLowerCase();
        const target = activeCategory.toLowerCase();
        if (target === "sản phẩm khác") {
          const known = [
            "ẩm thực thuần chay",
            "sản phẩm xanh",
            "ocop",
            "đặc sản địa phương",
          ];
          if (known.some((k) => cat.includes(k))) return false;
        } else if (!cat.includes(target)) {
          return false;
        }
      }
      if (!q) return true;
      return (
        item.brandName.toLowerCase().includes(q) ||
        item.boothCode.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [exhibitors, search, activeCategory]);

  return (
    <div className="space-y-10">
      {/* Category Overview Cards */}
      <div className="grid gap-6 md:grid-cols-3">
        {EXHIBITOR_CATEGORIES.map((cat) => (
          <div
            key={cat.id}
            className="rounded-2xl border border-border-gold bg-white p-6 shadow-xs"
          >
            <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-sage">
              {cat.countLabel}
            </span>
            <h2 className="mt-2 font-serif text-xl font-bold text-heading">
              {cat.name}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-muted">
              {cat.description}
            </p>
          </div>
        ))}
      </div>

      {/* Filter & Search Bar */}
      <div className="space-y-4 rounded-2xl border border-border-green bg-white p-5 shadow-xs">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div className="relative flex-1 max-w-md">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tìm kiếm theo tên thương hiệu hoặc mã gian..."
              aria-label="Tìm kiếm theo tên gian hàng"
              className="w-full rounded-[10px] border border-border-green bg-cream py-2.5 pr-4 pl-10 text-sm text-ink focus:border-forest focus:outline-none"
            />
          </div>

          <Link
            href="/so-do-hoi-cho"
            className="btn-secondary-green inline-flex shrink-0 items-center justify-center gap-2 px-5 py-2.5 text-xs uppercase tracking-wider"
          >
            Xem sơ đồ hội chợ
          </Link>
        </div>

        <div
          role="tablist"
          aria-label="Lọc danh sách gian hàng theo nhóm sản phẩm"
          className="flex flex-wrap gap-2"
        >
          {FILTER_TABS.map((tab) => {
            const active = activeCategory === tab;
            return (
              <button
                key={tab}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveCategory(tab)}
                className={cn(
                  "cursor-pointer rounded-[10px] border px-3.5 py-2 text-xs font-semibold transition-colors",
                  active
                    ? "border-forest bg-forest text-ivory"
                    : "border-border-green bg-cream text-heading hover:bg-surface-green"
                )}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      {/* Confirmed Exhibitors List OR Honest Pending Update State */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border-2 border-border-gold bg-white p-8 text-center shadow-xs sm:p-12">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-surface-green text-heading">
            <Store className="h-6 w-6" aria-hidden="true" />
          </div>
          <h3 className="mt-4 font-serif text-2xl font-bold text-heading">
            {exhibitors.length === 0
              ? "Đang cập nhật danh sách gian hàng chính thức"
              : "Không tìm thấy gian hàng phù hợp"}
          </h3>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-muted">
            {exhibitors.length === 0 ? (
              <>
                Theo thông báo trên Fanpage chính thức, mốc chốt danh sách gian
                hàng là ngày{" "}
                <strong className="text-ink">
                  {SITE_CONFIG.exhibitorCutoffLabel}
                </strong>
                . Ban Tổ chức đang rà soát và chỉ công bố tại đây các đơn vị đã
                được xác nhận chính thức (quy mô dự kiến 30 gian hàng tiêu
                chuẩn 3m × 3m).
              </>
            ) : (
              "Vui lòng thử từ khóa khác hoặc chọn nhóm sản phẩm 'Tất cả'."
            )}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/so-do-hoi-cho"
              className="btn-secondary-green px-5 py-2.5 text-xs uppercase tracking-wider"
            >
              Xem sơ đồ mặt bằng
            </Link>
            <Link
              href="/contact"
              className="rounded-[10px] border border-border-green bg-cream px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-heading hover:bg-surface-green"
            >
              Liên hệ Ban Tổ chức
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex items-start gap-2.5 rounded-r-xl border-l-4 border-gold bg-white px-4 py-3 text-xs text-muted">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-sage" aria-hidden="true" />
            <p>
              Hiển thị <strong>{filtered.length}</strong> đơn vị đã được Ban Tổ
              chức xác nhận công khai trên hệ thống (ngày chốt danh sách{" "}
              {SITE_CONFIG.exhibitorCutoffLabel}).
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-border-green bg-white p-6 shadow-xs"
              >
                <div>
                  {item.imageUrl && (
                    <div className="relative mb-4 aspect-[16/10] overflow-hidden rounded-xl border border-border-gold bg-cream">
                      <Image
                        src={item.imageUrl}
                        alt={item.brandName}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover"
                      />
                    </div>
                  )}
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-gold-soft px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-forest-dark">
                      {item.category}
                    </span>
                    {item.boothCode && (
                      <span className="font-mono text-xs font-bold text-heading">
                        Gian {item.boothCode}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-3 font-serif text-xl font-bold text-heading">
                    {item.brandName}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>

                <div className="mt-4 space-y-2 border-t border-border-green pt-3 text-xs text-muted">
                  <p className="flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
                    <span>{item.locationLabel}</span>
                  </p>
                  {item.contactPublic && (
                    <p className="font-semibold text-heading">
                      Liên hệ: {item.contactPublic}
                    </p>
                  )}
                  {item.boothCode && (
                    <Link
                      href={`/gian-hang/${item.boothCode}`}
                      className="inline-block font-bold uppercase tracking-wider text-heading hover:underline"
                    >
                      Xem vị trí & QR gian hàng →
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
