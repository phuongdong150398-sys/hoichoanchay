"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Calendar,
  CalendarPlus,
  Camera,
  Clock,
  Flame,
  LayoutGrid,
  List,
  MapPin,
  Mic,
  Music,
  Sparkles,
  Store,
  Users,
} from "lucide-react";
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

function SlotIcon({
  name,
  className,
}: {
  name?: ScheduleSlot["iconName"];
  className?: string;
}) {
  switch (name) {
    case "users":
      return <Users className={className} aria-hidden="true" />;
    case "music":
      return <Music className={className} aria-hidden="true" />;
    case "mic":
      return <Mic className={className} aria-hidden="true" />;
    case "sparkles":
      return <Sparkles className={className} aria-hidden="true" />;
    case "flame":
      return <Flame className={className} aria-hidden="true" />;
    case "camera":
      return <Camera className={className} aria-hidden="true" />;
    case "store":
      return <Store className={className} aria-hidden="true" />;
    default:
      return <Calendar className={className} aria-hidden="true" />;
  }
}

function TimelineSlotRow({
  dateKey,
  slot,
  compact = false,
}: {
  dateKey: string;
  slot: ScheduleSlot;
  compact?: boolean;
}) {
  const isGold = Boolean(slot.isHighlight);

  return (
    <div className="relative pl-7 sm:pl-9">
      {/* Timeline Node Dot */}
      <span
        aria-hidden="true"
        className={cn(
          "absolute top-5 left-0 flex h-4 w-4 items-center justify-center rounded-full border-2 shadow-xs sm:left-0.5",
          isGold
            ? "border-gold bg-gold ring-4 ring-gold/25"
            : "border-gold bg-forest"
        )}
      />

      <article
        className={cn(
          "rounded-2xl border p-4 transition-all sm:p-5",
          isGold
            ? "bg-brand-gradient border-2 border-gold text-ivory shadow-md"
            : "border-border-green bg-white text-ink shadow-xs hover:border-sage/45 hover:shadow-sm"
        )}
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:gap-4">
          {/* Green Brand Time Pill */}
          <span
            className={cn(
              "inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-extrabold tracking-wide shadow-xs",
              isGold
                ? "bg-gold-gradient text-forest-dark"
                : "bg-brand-gradient text-ivory"
            )}
          >
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{slot.time}</span>
          </span>

          <div className="min-w-0 flex-1">
            <div className="flex items-start gap-2.5">
              <span
                className={cn(
                  "mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl",
                  isGold
                    ? "border border-gold/50 bg-gold/20 text-gold-light"
                    : "bg-surface-green text-forest"
                )}
              >
                <SlotIcon name={slot.iconName} className="h-4 w-4" />
              </span>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h4
                    className={cn(
                      "font-serif font-bold leading-snug",
                      compact ? "text-lg" : "text-xl",
                      isGold ? "text-gold-light uppercase tracking-wide" : "text-heading"
                    )}
                  >
                    {slot.title}
                  </h4>
                  {isGold && (
                    <span className="rounded-full border border-gold/60 bg-gold/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-gold-light">
                      Điểm nhấn Khai mạc
                    </span>
                  )}
                </div>

                {slot.description && (
                  <p
                    className={cn(
                      "mt-1 text-xs leading-relaxed sm:text-sm",
                      isGold ? "text-ivory/95 font-medium" : "text-muted"
                    )}
                  >
                    {slot.description}
                  </p>
                )}

                {slot.subItems && slot.subItems.length > 0 && (
                  <ul className="mt-2 grid gap-1 text-xs text-ink/90 sm:grid-cols-2 sm:text-sm">
                    {slot.subItems.map((sub) => (
                      <li key={sub} className="flex items-start gap-1.5">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-dark"
                        />
                        <span>{sub}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {(slot.registrationHref || (slot.startTime && !compact)) && (
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    {slot.registrationHref && (
                      <Link
                        href={slot.registrationHref}
                        className={cn(
                          "inline-flex items-center rounded-[10px] px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider transition-colors",
                          isGold
                            ? "bg-gold-gradient text-forest-dark hover:brightness-105"
                            : "border border-border-green bg-cream text-heading hover:bg-surface-green"
                        )}
                      >
                        {slot.registrationLabel ?? "Xem chi tiết"}
                      </Link>
                    )}
                    {slot.startTime && !compact && (
                      <button
                        type="button"
                        onClick={() => buildIcsFile(dateKey, slot)}
                        className={cn(
                          "inline-flex cursor-pointer items-center gap-1 rounded-[10px] border px-2.5 py-1.5 text-[11px] font-semibold transition-colors",
                          isGold
                            ? "border-gold/50 text-gold-light hover:bg-gold/15"
                            : "border-forest/20 text-muted hover:border-forest hover:text-forest"
                        )}
                      >
                        <CalendarPlus className="h-3.5 w-3.5" />
                        Thêm vào lịch
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}

function OpeningCeremonyTimeline({
  day,
  compact = false,
}: {
  day: ScheduleDay;
  compact?: boolean;
}) {
  return (
    <div className="space-y-5">
      {!compact && day.ceremonyTitle && (
        <div className="bg-brand-gradient rounded-2xl border-2 border-gold/60 p-6 text-ivory shadow-sm sm:p-7">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
            <div>
              <span className="inline-block rounded-full border border-gold/50 bg-gold/20 px-3 py-0.5 text-[11px] font-bold uppercase tracking-[0.18em] text-gold-light">
                Chương trình chính thức • Ngày 01 – Gieo Mầm
              </span>
              <h3 className="mt-2 font-serif text-xl font-bold leading-snug text-ivory sm:text-2xl">
                {day.ceremonyTitle}
              </h3>
            </div>
            <div className="space-y-1 text-xs text-gold-soft sm:text-sm md:text-right">
              <p className="font-bold text-gold-light">
                {day.dayNumberLabel}, {day.dateLabel}
              </p>
              {day.ceremonyVenue && <p>{day.ceremonyVenue}</p>}
            </div>
          </div>
        </div>
      )}

      {/* Vertical Timeline */}
      <div className="relative space-y-4 before:absolute before:top-6 before:bottom-6 before:left-[7px] before:w-0.5 before:bg-forest/25 sm:before:left-[9px]">
        {day.slots.map((slot) => (
          <TimelineSlotRow
            key={slot.id}
            dateKey={day.dateKey}
            slot={slot}
            compact={compact}
          />
        ))}
      </div>
    </div>
  );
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

      {/* 3-Column Desktop View */}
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
              <div className="flex-1 p-4">
                {day.ceremonyTitle ? (
                  <OpeningCeremonyTimeline day={day} compact />
                ) : (
                  <div className="space-y-4">
                    {day.slots.map((slot) => (
                      <SlotCard
                        key={slot.id}
                        dateKey={day.dateKey}
                        slot={slot}
                        compact
                      />
                    ))}
                  </div>
                )}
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

          <div role="tabpanel" className="mt-8">
            {activeDay.ceremonyTitle ? (
              <OpeningCeremonyTimeline day={activeDay} />
            ) : (
              <div className="grid gap-5 md:grid-cols-2">
                {activeDay.slots.map((slot) => (
                  <SlotCard
                    key={slot.id}
                    dateKey={activeDay.dateKey}
                    slot={slot}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
