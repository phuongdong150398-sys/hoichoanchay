"use client";

import { useState } from "react";
import Link from "next/link";
import { Clock, MapPin } from "lucide-react";
import { SCHEDULE_DAYS } from "@/data/event-content";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils/cn";

export function ScheduleInteractive() {
  const [activeKey, setActiveKey] = useState(SCHEDULE_DAYS[0]?.dateKey ?? "");
  const activeDay =
    SCHEDULE_DAYS.find((d) => d.dateKey === activeKey) ?? SCHEDULE_DAYS[0];

  if (!activeDay) return null;

  return (
    <div>
      <div
        role="tablist"
        aria-label="Chọn ngày lễ hội"
        className="grid gap-3 sm:grid-cols-3"
      >
        {SCHEDULE_DAYS.map((day) => {
          const isSelected = day.dateKey === activeDay.dateKey;
          return (
            <button
              key={day.dateKey}
              role="tab"
              aria-selected={isSelected}
              type="button"
              onClick={() => setActiveKey(day.dateKey)}
              className={cn(
                "border px-5 py-4 text-left transition-all",
                isSelected
                  ? "border-forest bg-forest text-white shadow-sm"
                  : "border-forest/15 bg-white text-ink hover:border-forest/40 hover:bg-beige/40"
              )}
            >
              <span
                className={cn(
                  "block text-[11px] font-semibold uppercase tracking-[0.2em]",
                  isSelected ? "text-gold" : "text-muted"
                )}
              >
                {day.dateLabel}
              </span>
              <span className="mt-1 block font-serif text-lg font-medium">
                {day.themeTitle}
              </span>
            </button>
          );
        })}
      </div>

      <div role="tabpanel" className="mt-8 space-y-4">
        {activeDay.slots.map((slot) => (
          <article
            key={slot.id}
            className="border border-forest/12 bg-white p-6 transition-colors hover:border-forest/30 sm:p-7"
          >
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-forest">
                    <Clock className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
                    {slot.time}
                  </span>
                  {slot.isTentative && (
                    <Badge variant="tentative">Lịch trình dự kiến</Badge>
                  )}
                </div>
                <h3 className="font-serif text-xl font-semibold text-ink sm:text-2xl">
                  {slot.title}
                </h3>
                <p className="max-w-3xl text-sm leading-relaxed text-muted">
                  {slot.description}
                </p>
              </div>

              {slot.activitySlug && (
                <Link
                  href={`/activities/${slot.activitySlug}`}
                  className="shrink-0 self-start border border-forest/25 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-forest transition-colors hover:bg-forest hover:text-white"
                >
                  Chi tiết hoạt động
                </Link>
              )}
            </div>

            <div className="mt-4 flex items-center gap-2 border-t border-forest/10 pt-3 text-xs text-muted">
              <MapPin className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
              <span>{slot.location}</span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
