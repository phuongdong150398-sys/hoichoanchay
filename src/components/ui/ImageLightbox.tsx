"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";

export interface LightboxImageItem {
  id: string;
  title: string;
  subtitle?: string;
  description?: string;
  imageSrc: string;
  imageAlt: string;
  width?: number;
  height?: number;
  notice?: string;
}

export function ImageLightbox({
  items,
  activeIndex,
  onClose,
  onNavigate,
}: {
  items: LightboxImageItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}) {
  const [zoom, setZoom] = useState(1);

  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const current = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    setZoom(1);
  }, [activeIndex]);

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft" && items.length > 1) {
        onNavigate((activeIndex - 1 + items.length) % items.length);
      } else if (e.key === "ArrowRight" && items.length > 1) {
        onNavigate((activeIndex + 1) % items.length);
      } else if (e.key === "+" || e.key === "=") {
        setZoom((z) => Math.min(2.5, Number((z + 0.25).toFixed(2))));
      } else if (e.key === "-") {
        setZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, activeIndex, items.length, onClose, onNavigate]);

  if (!isOpen || !current || activeIndex === null) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      className="fixed inset-0 z-50 flex flex-col bg-forest-dark/95 text-white backdrop-blur-sm"
      onClick={onClose}
    >
      {/* Top Bar */}
      <div
        className="flex flex-wrap items-center justify-between gap-3 border-b border-gold/25 bg-forest-dark/90 px-4 py-3 sm:px-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="min-w-0 flex-1">
          {current.subtitle && (
            <p className="truncate text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
              {current.subtitle}
            </p>
          )}
          <h3 className="truncate font-serif text-lg font-semibold text-white sm:text-xl">
            {current.title}
          </h3>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() =>
              setZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))))
            }
            disabled={zoom <= 1}
            aria-label="Thu nhỏ ảnh"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-ivory/25 text-ivory hover:bg-white/10 disabled:opacity-40"
          >
            <ZoomOut className="h-4 w-4" />
          </button>
          <span className="min-w-[3.25rem] text-center font-mono text-xs text-ivory">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={() =>
              setZoom((z) => Math.min(2.5, Number((z + 0.25).toFixed(2))))
            }
            disabled={zoom >= 2.5}
            aria-label="Phóng to ảnh"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-ivory/25 text-ivory hover:bg-white/10 disabled:opacity-40"
          >
            <ZoomIn className="h-4 w-4" />
          </button>
          {zoom > 1 && (
            <button
              type="button"
              onClick={() => setZoom(1)}
              aria-label="Đặt lại kích thước 100%"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-ivory/25 text-ivory hover:bg-white/10"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng cửa sổ xem ảnh"
            className="ml-2 inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-gold/50 bg-forest text-white hover:bg-gold hover:text-ink"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Main Viewport */}
      <div
        className="relative flex flex-1 items-center justify-center overflow-auto p-4 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {items.length > 1 && (
          <button
            type="button"
            onClick={() =>
              onNavigate((activeIndex - 1 + items.length) % items.length)
            }
            aria-label="Ảnh trước"
            className="fixed left-3 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center border border-gold/40 bg-forest-dark/85 text-white hover:bg-gold hover:text-ink sm:left-6"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}

        <div
          className="relative flex max-h-full max-w-full items-center justify-center transition-transform duration-200"
          style={{
            transform: `scale(${zoom})`,
            transformOrigin: "center center",
          }}
        >
          <Image
            src={current.imageSrc}
            alt={current.imageAlt}
            width={current.width ?? 1024}
            height={current.height ?? 1024}
            className="max-h-[75vh] w-auto max-w-full bg-white/5 object-contain shadow-2xl"
            priority
          />
        </div>

        {items.length > 1 && (
          <button
            type="button"
            onClick={() => onNavigate((activeIndex + 1) % items.length)}
            aria-label="Ảnh tiếp theo"
            className="fixed right-3 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center border border-gold/40 bg-forest-dark/85 text-white hover:bg-gold hover:text-ink sm:right-6"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Footer Info */}
      <div
        className="border-t border-gold/20 bg-forest-dark/90 px-4 py-3 text-center text-xs text-ivory/85 sm:px-6"
        onClick={(e) => e.stopPropagation()}
      >
        {current.description && <p>{current.description}</p>}
        {current.notice && (
          <p className="mt-1 font-semibold text-gold">{current.notice}</p>
        )}
        <p className="mt-1 text-[11px] text-ivory/60">
          Phím tắt: ← / → chuyển ảnh • + / - phóng to thu nhỏ • ESC để đóng
        </p>
      </div>
    </div>
  );
}
