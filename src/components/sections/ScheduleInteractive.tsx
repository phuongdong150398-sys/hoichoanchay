"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { CalendarPlus, Clock, LayoutGrid, List, MapPin } from "lucide-react";
import { SCHEDULE_DAYS } from "@/data/event-content";
import type { ScheduleDay, ScheduleSlot } from "@/types/event";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils/cn";

function buildIcsFile(dateKey: string, slot: ScheduleSlot) {
  const cleanDate = dateKey.replace(/-/g, "");
  const start = (slot.startTime || "08:00").replace(":", "") + "00";
  const end = (slot.endTime || "09:00").replace(":", "") + "00";

  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//GENKAN VEGAN//VEGAN FOOD FAIR 2027//VI",
    "BEGIN:VEVENT",
    `UID:${slot.id}@veganfoodfair2027`,
    `DTSTART;TZID=Asia/Ho_Chi_Minh:${cleanDate}T${start}`,
    `DTEND;TZID=Asia/Ho_Chi_Minh:${cleanDate}T${end}`,
    `SUMMARY:${slot.title} — Vegan Food Fair 2027`,
    `LOCATION:${slot.location}`,
    `DESCRIPTION:${slot.description}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `vff2027-${slot.id}.ics`;
  a.click();
  URL.revokeObjectURL(url);
}

function SlotCard({
  dateKey,
  slot,
  compact = false,
}: {
  dateKey: string;
  slot: ScheduleSlot;
  compact?: boolean;
}) {
  return (
    <article className="flex flex-col justify-between rounded-2xl border border-border-green bg-white p-5 shadow-xs transition-all hover:border-sage/45 hover:shadow-md">
      <div>
        {!compact && slot.imageSrc && (
          <div className="relative mb-4 aspect-[16/9] overflow-hidden rounded-xl border border-border-gold bg-cream">
            <Image
              src={slot.imageSrc}
              alt={slot.title}
              fill
              sizes="(max-width: 768px) 100vw, 400px"
              className="object-cover"
            />
          </div>
        )}

        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border-green bg-surface-green px-3 py-1 text-xs font-bold text-heading">
            <Clock className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
            {slot.time}
          </span>
          <span className="text-[11px] font-bold uppercase tracking-wider text-sage">
            {slot.category}
          </span>
          {slot.isTentative && <Badge variant="tentative">Dự kiến</Badge>}
        </div>

        <h3 className="mt-3 font-serif text-xl font-bold text-heading">
          {slot.title}
        </h3>
        <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
          {slot.description}
        </p>
      </div>

      <div className="mt-4 space-y-3 border-t border-border-green pt-3">
        <div className="flex items-center gap-1.5 text-xs text-muted">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-sage" aria-hidden="true" />
          <span>{slot.location}</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {slot.registrationHref && (
            <Link
              href={slot.registrationHref}
              className="btn-primary-gold px-3.5 py-1.5 text-[11px] uppercase tracking-wider"
            >
              {slot.registrationLabel ?? "Đăng ký"}
            </Link>
          )}
          {slot.activitySlug && (
            <Link
              href={`/activities/${slot.activitySlug}`}
              className="rounded-[10px] border border-border-green bg-cream px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-heading hover:bg-surface-green"
            >
              Chi tiết
            </Link>
          )}
          {slot.startTime && (
            <button
              type="button"
              onClick={() => buildIcsFile(dateKey, slot)}
              className="inline-flex cursor-pointer items-center gap-1 border border-forest/20 px-2.5 py-1.5 text-[11px] font-semibold text-muted hover:border-forest hover:text-forest"
            >
              <CalendarPlus className="h-3.5 w-3.5" />
              Thêm vào lịch
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

export function ScheduleInteractive({
  days = SCHEDULE_DAYS,
  defaultView = "tabs",
}: {
  days?: ScheduleDay[];
  defaultView?: "tabs" | "columns";
}) {
  const [viewMode, setViewMode] = useState<"tabs" | "columns">(defaultView);
  const [activeKey, setActiveKey] = useState(days[0]?.dateKey ?? "");
  const activeDay = days.find((d) => d.dateKey === activeKey) ?? days[0];

  if (!activeDay) return null;

  return (
    <div className="space-y-6">
      {/* View Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs italic text-muted">
          Lịch trình có thể được điều chỉnh theo thông báo của Ban Tổ chức.
        </p>
        <div className="hidden items-center gap-1.5 lg:flex">
            <button
            type="button"
            onClick={() => setViewMode("columns")}
            className={cn(
              "inline-flex cursor-pointer items-center gap-1.5 rounded-[10px] border px-3 py-1.5 text-xs font-semibold",
              viewMode === "columns"
                ? "border-forest bg-forest text-ivory"
                : "border-border-green bg-white text-heading hover:bg-surface-green"
            )}
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            Xem 3 cột
          </button>
          <button
            type="button"
            onClick={() => setViewMode("tabs")}
            className={cn(
              "inline-flex cursor-pointer items-center gap-1.5 rounded-[10px] border px-3 py-1.5 text-xs font-semibold",
              viewMode === "tabs"
                ? "border-forest bg-forest text-ivory"
                : "border-border-green bg-white text-heading hover:bg-surface-green"
            )}
          >
            <List className="h-3.5 w-3.5" />
            Theo từng ngày
          </button>
        </div>
      </div>

      {/* 3-Column Desktop Timeline */}
      {viewMode === "columns" ? (
        <div className="grid gap-6 lg:grid-cols-3">
          {days.map((day) => (
            <section
              key={day.dateKey}
              className="flex flex-col overflow-hidden rounded-2xl border border-border-green bg-surface-green/60 shadow-xs"
            >
              <div className="bg-brand-gradient border-b border-gold/50 p-6 text-ivory">
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold">
                  {day.dayNumberLabel} • {day.dateLabel}
                </span>
                <h3 className="mt-1 font-serif text-2xl font-bold text-ivory">
                  {day.themeName}
                </h3>
                <p className="mt-1 text-xs italic text-gold-light">
                  {day.themeSubtitle}
                </p>
              </div>
              <div className="flex-1 space-y-4 p-4">
                {day.slots.map((slot) => (
                  <SlotCard
                    key={slot.id}
                    dateKey={day.dateKey}
                    slot={slot}
                    compact
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <div>
          <div
            role="tablist"
            aria-label="Chọn ngày lễ hội"
            className="grid gap-3 sm:grid-cols-3"
          >
            {days.map((day) => {
              const isSelected = day.dateKey === activeDay.dateKey;
              return (
                <button
                  key={day.dateKey}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => setActiveKey(day.dateKey)}
                  className={cn(
                    "cursor-pointer rounded-2xl border px-5 py-4 text-left transition-all",
                    isSelected
                      ? "bg-brand-gradient border-gold/60 text-ivory shadow-md"
                      : "border-border-green bg-white text-heading hover:border-sage/45 hover:bg-surface-green"
                  )}
                >
                  <span
                    className={cn(
                      "block text-[11px] font-bold uppercase tracking-[0.2em]",
                      isSelected ? "text-gold" : "text-muted"
                    )}
                  >
                    {day.dateLabel}
                  </span>
                  <span className="mt-1 block font-serif text-xl font-bold">
                    {day.themeTitle}
                  </span>
                  <span
                    className={cn(
                      "mt-0.5 block text-xs italic",
                      isSelected ? "text-gold-light" : "text-muted"
                    )}
                  >
                    {day.themeSubtitle}
                  </span>
                </button>
              );
            })}
          </div>

          <div role="tabpanel" className="mt-8 grid gap-5 md:grid-cols-2">
            {activeDay.slots.map((slot) => (
              <SlotCard
                key={slot.id}
                dateKey={activeDay.dateKey}
                slot={slot}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
