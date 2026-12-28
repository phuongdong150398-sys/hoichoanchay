"use client";

import { useState } from "react";
import { Expand, UtensilsCrossed } from "lucide-react";
import {
  BUFFET_MENU_CATEGORIES,
  type BuffetMenuCategory,
} from "@/data/official-buffet";
import { ImageLightbox } from "@/components/ui/ImageLightbox";
import { cn } from "@/lib/utils/cn";

type TabId = "all" | BuffetMenuCategory["id"];

export function BuffetMenuTabs() {
  const [activeTab, setActiveTab] = useState<TabId>("all");
  const [posterOpen, setPosterOpen] = useState(false);

  const tabs: Array<{ id: TabId; label: string; count: string }> = [
    { id: "all", label: "Tất cả", count: "41 mục" },
    ...BUFFET_MENU_CATEGORIES.map((c) => ({
      id: c.id,
      label: c.label,
      count: c.countLabel,
    })),
  ];

  const visibleCategories =
    activeTab === "all"
      ? BUFFET_MENU_CATEGORIES
      : BUFFET_MENU_CATEGORIES.filter((c) => c.id === activeTab);

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 border-b border-border-green pb-5 md:flex-row md:items-center">
        <div
          role="tablist"
          aria-label="Phân nhóm thực đơn Buffet"
          className="flex flex-wrap gap-2"
        >
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "cursor-pointer rounded-[10px] border px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors",
                  active
                    ? "border-forest bg-forest text-ivory shadow-xs"
                    : "border-border-green bg-white text-heading hover:bg-surface-green"
                )}
              >
                {tab.label}{" "}
                <span
                  className={cn(
                    "ml-1 text-[10px]",
                    active ? "text-gold" : "text-muted"
                  )}
                >
                  ({tab.count})
                </span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setPosterOpen(true)}
          className="btn-primary-gold inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 px-4 py-2.5 text-xs uppercase tracking-wider"
        >
          <Expand className="h-3.5 w-3.5" aria-hidden="true" />
          Xem poster thực đơn gốc
        </button>
      </div>

      <div className="space-y-8">
        {visibleCategories.map((category) => (
          <section
            key={category.id}
            aria-labelledby={`menu-${category.id}`}
            className="rounded-2xl border border-border-green bg-white p-6 shadow-xs sm:p-8"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border-gold pb-4">
              <div className="flex items-center gap-2.5">
                <UtensilsCrossed
                  className="h-5 w-5 text-sage"
                  aria-hidden="true"
                />
                <h3
                  id={`menu-${category.id}`}
                  className="font-serif text-2xl font-bold text-heading sm:text-3xl"
                >
                  {category.label}
                </h3>
              </div>
              <span className="rounded-full border border-border-gold bg-gold-soft px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-forest-dark">
                {category.countLabel}
              </span>
            </div>

            <ol className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
              {category.items.map((item) => (
                <li
                  key={`${category.id}-${item.number}`}
                  className="flex items-baseline gap-3 border-b border-border-green/70 pb-2.5 text-sm text-ink"
                >
                  <span className="w-6 shrink-0 font-mono text-xs font-bold text-sage">
                    {String(item.number).padStart(2, "0")}.
                  </span>
                  <span className="font-medium">{item.name}</span>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>

      <ImageLightbox
        items={[
          {
            id: "official-menu-poster",
            title: "Poster thực đơn Đại tiệc Buffet Thuần chay",
            subtitle: "17h00 – 20h00, Thứ Bảy, 02/01/2027",
            description:
              "Bảo tàng Quảng Trị – 08 Hùng Vương, Đồng Hới • Hotline: 0989 631 186 – 0773 665 656",
            imageSrc: "/images/official/official-buffet-menu-v2.webp",
            imageAlt:
              "Poster thực đơn chính thức Đại tiệc Buffet Thuần chay Vegan Food Fair 2027",
            width: 582,
            height: 1024,
          },
        ]}
        activeIndex={posterOpen ? 0 : null}
        onClose={() => setPosterOpen(false)}
        onNavigate={() => {}}
      />
    </div>
  );
}
