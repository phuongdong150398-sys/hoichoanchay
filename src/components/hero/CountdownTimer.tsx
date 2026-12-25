"use client";

import { useEffect, useState } from "react";
import { SITE_CONFIG } from "@/config/site";

interface TimeRemaining {
  status: "upcoming" | "live" | "ended";
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function computeTimeRemaining(): TimeRemaining {
  const now = Date.now();
  const start = new Date(SITE_CONFIG.openingIso).getTime();
  const end = new Date(SITE_CONFIG.closingIso).getTime();

  if (now >= end) {
    return { status: "ended", days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  if (now >= start) {
    return { status: "live", days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const diff = start - now;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { status: "upcoming", days, hours, minutes, seconds };
}

export function CountdownTimer() {
  const [time, setTime] = useState<TimeRemaining | null>(null);

  useEffect(() => {
    setTime(computeTimeRemaining());
    const id = setInterval(() => {
      setTime(computeTimeRemaining());
    }, 1000);
    return () => clearInterval(id);
  }, []);

  if (!time) {
    return (
      <div className="inline-flex gap-3 border border-gold/30 bg-forest-dark/60 px-5 py-3 backdrop-blur-sm">
        <span className="text-xs uppercase tracking-[0.2em] text-ivory/80">
          Đang tải đếm ngược ({SITE_CONFIG.timezone})...
        </span>
      </div>
    );
  }

  if (time.status === "live") {
    return (
      <div className="inline-flex items-center gap-3 border border-gold bg-forest-dark/80 px-6 py-3 backdrop-blur-sm">
        <span className="h-2.5 w-2.5 rounded-full bg-gold animate-pulse" />
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
          Sự kiện đang diễn ra tại Quảng Trị
        </span>
      </div>
    );
  }

  if (time.status === "ended") {
    return (
      <div className="inline-flex items-center gap-3 border border-gold/40 bg-forest-dark/80 px-6 py-3 backdrop-blur-sm">
        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-ivory">
          Vegan Food Fair 2027 đã khép lại — Hẹn gặp lại mùa lễ hội tiếp theo
        </span>
      </div>
    );
  }

  const blocks = [
    { value: time.days, label: "Ngày" },
    { value: time.hours, label: "Giờ" },
    { value: time.minutes, label: "Phút" },
    { value: time.seconds, label: "Giây" },
  ];

  return (
    <div
      aria-label="Đếm ngược đến giờ khai mạc (giờ Việt Nam)"
      className="inline-grid grid-cols-4 gap-3 sm:gap-4"
    >
      {blocks.map((block) => (
        <div
          key={block.label}
          className="flex min-w-[68px] flex-col items-center rounded-xl border border-gold/50 bg-forest-dark/75 px-3 py-2.5 shadow-sm backdrop-blur-md sm:min-w-[82px] sm:px-4 sm:py-3"
        >
          <span className="font-serif text-2xl font-bold text-gold sm:text-3xl">
            {String(block.value).padStart(2, "0")}
          </span>
          <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-ivory/90">
            {block.label}
          </span>
        </div>
      ))}
    </div>
  );
}
