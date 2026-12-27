"use client";

import { useMemo, useState, useRef } from "react";
import Link from "next/link";
import {
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Maximize2,
  Minimize2,
  Search,
  Map as MapIcon,
  List,
  X,
  ArrowRight,
  ShieldAlert,
} from "lucide-react";
import {
  BOOTH_STATUS_META,
  type BoothItem,
  type BoothStatus,
} from "@/data/booth-map";
import { QRDisplay } from "@/components/ticketing/QRDisplay";
import { cn } from "@/lib/utils/cn";

export function InteractiveBoothMap({
  booths,
  siteUrl,
  allowRegistration = false,
}: {
  booths: BoothItem[];
  siteUrl: string;
  allowRegistration?: boolean;
}) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [groupFilter, setGroupFilter] = useState<string>("all");
  const [mobileMode, setMobileMode] = useState<"map" | "list">("map");
  const [selected, setSelected] = useState<BoothItem | null>(null);

  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });
  const [isFullscreen, setIsFullscreen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return booths.filter((b) => {
      if (statusFilter !== "all" && b.status !== statusFilter) return false;
      if (groupFilter !== "all" && b.boothGroup !== groupFilter) return false;
      if (!q) return true;
      return (
        b.boothCode.toLowerCase().includes(q) ||
        b.publicName.toLowerCase().includes(q) ||
        b.publicCategory.toLowerCase().includes(q)
      );
    });
  }, [booths, search, statusFilter, groupFilter]);

  const filteredSet = useMemo(
    () => new Set(filtered.map((b) => b.boothCode)),
    [filtered]
  );

  const resetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const toggleFullscreen = async () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      await containerRef.current.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      await document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("[data-booth-node='true']")) return;
    setDragging(true);
    dragStart.current = { x: e.clientX - pan.x, y: e.clientY - pan.y };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    setPan({
      x: e.clientX - dragStart.current.x,
      y: e.clientY - dragStart.current.y,
    });
  };

  const handlePointerUp = () => setDragging(false);

  const statusCounts = useMemo(() => {
    const map: Record<BoothStatus, number> = {
      available: 0,
      pending: 0,
      reserved: 0,
      occupied: 0,
      unavailable: 0,
    };
    booths.forEach((b) => {
      map[b.status] += 1;
    });
    return map;
  }, [booths]);

  return (
    <div ref={containerRef} className="space-y-6 bg-ivory">
      {/* Legend & Important Verification Notice */}
      <div className="border border-gold/50 bg-white p-4 text-xs text-muted">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4">
            {(Object.keys(BOOTH_STATUS_META) as BoothStatus[]).map((st) => (
              <span key={st} className="inline-flex items-center gap-2">
                <span
                  className="inline-block h-3.5 w-3.5 border"
                  style={{
                    backgroundColor: BOOTH_STATUS_META[st].fillHex,
                    borderColor: BOOTH_STATUS_META[st].strokeHex,
                  }}
                />
                <span className="font-medium text-ink">
                  {BOOTH_STATUS_META[st].label} ({statusCounts[st]})
                </span>
              </span>
            ))}
          </div>
          <span className="font-semibold text-forest">
            Kích thước chuẩn: 3 × 3 m
          </span>
        </div>
        <p className="mt-2.5 flex items-start gap-2 border-t border-forest/10 pt-2.5 text-[11px]">
          <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-dark" />
          <span>
            Lưu ý: Trạng thái các gian hàng (bao gồm 1B, 4B, 5B và nhãn 1BM từ
            sơ đồ tham chiếu) đang được đối chiếu và xác nhận bởi Ban Tổ chức.
            Vị trí và kích thước trên sơ đồ mang tính minh họa bố cục, không thay
            thế bản vẽ đo đạc kỹ thuật.
          </span>
        </p>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3 border border-forest/15 bg-white p-4">
        <div className="flex flex-1 flex-wrap items-center gap-3">
          <div className="relative min-w-[210px] flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tìm mã gian (1A, 4B...), tên đơn vị, sản phẩm..."
              className="w-full border border-forest/20 py-2 pl-9 pr-3 text-sm focus:border-forest focus:outline-none"
            />
          </div>

          <select
            value={groupFilter}
            onChange={(e) => setGroupFilter(e.target.value)}
            aria-label="Lọc theo cụm"
            className="border border-forest/20 px-3 py-2 text-sm"
          >
            <option value="all">Tất cả cụm</option>
            <option value="A">Nhóm A (1A – 16A)</option>
            <option value="B">Nhóm B (1B – 16B)</option>
            <option value="SPECIAL">Đặc biệt (1BM)</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Lọc theo trạng thái"
            className="border border-forest/20 px-3 py-2 text-sm"
          >
            <option value="all">Tất cả trạng thái</option>
            {(Object.keys(BOOTH_STATUS_META) as BoothStatus[]).map((st) => (
              <option key={st} value={st}>
                {BOOTH_STATUS_META[st].label}
              </option>
            ))}
          </select>
        </div>

        {/* View Mode & Zoom Controls */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setMobileMode("map")}
            className={cn(
              "inline-flex cursor-pointer items-center gap-1 border px-3 py-2 text-xs font-semibold",
              mobileMode === "map"
                ? "border-forest bg-forest text-white"
                : "border-forest/20 bg-white text-ink"
            )}
          >
            <MapIcon className="h-3.5 w-3.5" />
            Sơ đồ
          </button>
          <button
            type="button"
            onClick={() => setMobileMode("list")}
            className={cn(
              "inline-flex cursor-pointer items-center gap-1 border px-3 py-2 text-xs font-semibold",
              mobileMode === "list"
                ? "border-forest bg-forest text-white"
                : "border-forest/20 bg-white text-ink"
            )}
          >
            <List className="h-3.5 w-3.5" />
            Danh sách ({filtered.length})
          </button>

          {mobileMode === "map" && (
            <>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(2.2, +(z + 0.2).toFixed(1)))}
                aria-label="Phóng to"
                className="cursor-pointer border border-forest/20 bg-white p-2 hover:bg-ivory"
              >
                <ZoomIn className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(0.7, +(z - 0.2).toFixed(1)))}
                aria-label="Thu nhỏ"
                className="cursor-pointer border border-forest/20 bg-white p-2 hover:bg-ivory"
              >
                <ZoomOut className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={resetView}
                aria-label="Trở lại vị trí tổng quan"
                className="cursor-pointer border border-forest/20 bg-white p-2 hover:bg-ivory"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => void toggleFullscreen()}
                aria-label="Toàn màn hình"
                className="cursor-pointer border border-forest/20 bg-white p-2 hover:bg-ivory"
              >
                {isFullscreen ? (
                  <Minimize2 className="h-4 w-4" />
                ) : (
                  <Maximize2 className="h-4 w-4" />
                )}
              </button>
            </>
          )}
        </div>
      </div>

      {/* Interactive SVG Map or List Fallback */}
      {mobileMode === "list" ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((booth) => {
            const meta = BOOTH_STATUS_META[booth.status];
            return (
              <button
                key={booth.boothCode}
                type="button"
                onClick={() => setSelected(booth)}
                className="cursor-pointer border border-forest/15 bg-white p-5 text-left transition-colors hover:border-forest"
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif text-2xl font-semibold text-forest">
                    Gian {booth.boothCode}
                  </span>
                  <span
                    className={`border px-2.5 py-0.5 text-[11px] font-semibold ${meta.colorClass}`}
                  >
                    {meta.label}
                  </span>
                </div>
                <p className="mt-1 text-xs text-muted">
                  Kích thước: {booth.widthM} × {booth.depthM} m • Nhóm{" "}
                  {booth.boothGroup}
                </p>
                {booth.isPublicProfile && booth.publicName ? (
                  <p className="mt-3 text-sm font-semibold text-ink">
                    {booth.publicName}
                  </p>
                ) : (
                  <p className="mt-3 text-xs italic text-muted">
                    {booth.statusNote || "Thông tin đơn vị đang cập nhật"}
                  </p>
                )}
              </button>
            );
          })}
        </div>
      ) : (
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          className="relative h-[540px] w-full cursor-grab overflow-hidden border border-forest/20 bg-[#EAE3D4] active:cursor-grabbing sm:h-[620px]"
        >
          <svg
            viewBox="0 0 1120 620"
            className="h-full w-full select-none"
            style={{
              transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
              transformOrigin: "center center",
              transition: dragging ? "none" : "transform 160ms ease-out",
            }}
            role="img"
            aria-label="Sơ đồ gian hàng Hội chợ Ẩm thực Thuần chay"
          >
            {/* Top Street: Đường Quang Trung */}
            <rect x="0" y="0" width="1120" height="62" fill="#202820" />
            <line
              x1="40"
              y1="31"
              x2="1080"
              y2="31"
              stroke="#D9B86C"
              strokeWidth="2"
              strokeDasharray="18 14"
              opacity="0.65"
            />
            <rect x="440" y="10" width="240" height="42" rx="4" fill="#173325" />
            <text
              x="560"
              y="36"
              textAnchor="middle"
              fill="#F4F0E5"
              fontSize="16"
              fontWeight="700"
              letterSpacing="2"
            >
              ĐƯỜNG QUANG TRUNG
            </text>

            {/* Courtyard Floor */}
            <rect
              x="40"
              y="76"
              width="1040"
              height="516"
              rx="10"
              fill="#F4F0E5"
              stroke="#244D38"
              strokeWidth="2"
            />

            {/* Main Entrance Archway */}
            <rect
              x="496"
              y="72"
              width="128"
              height="48"
              rx="6"
              fill="#244D38"
              stroke="#D9B86C"
              strokeWidth="2"
            />
            <text
              x="560"
              y="93"
              textAnchor="middle"
              fill="#D9B86C"
              fontSize="10"
              fontWeight="700"
            >
              CỔNG VÀO CHÍNH
            </text>
            <text
              x="560"
              y="109"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="9"
              fontWeight="600"
            >
              Hội chợ Ẩm thực Thuần chay
            </text>

            {/* Security Booth (Bảo vệ) */}
            <rect
              x="636"
              y="88"
              width="52"
              height="44"
              rx="4"
              fill="#E9E1D2"
              stroke="#244D38"
              strokeWidth="1.5"
            />
            <text
              x="662"
              y="114"
              textAnchor="middle"
              fill="#202820"
              fontSize="10"
              fontWeight="700"
            >
              Bảo vệ
            </text>

            {/* Inner Left Support Structure next to 1BM */}
            <rect
              x="164"
              y="220"
              width="82"
              height="44"
              rx="3"
              fill="#D6D3C9"
              stroke="#777D73"
              strokeWidth="1"
            />
            <text
              x="205"
              y="246"
              textAnchor="middle"
              fill="#202820"
              fontSize="9"
            >
              Khu phụ trợ
            </text>

            {/* Trees & Planters (Central Green Courtyard & Pedestrian Walkways) */}
            {[
              { x: 405, y: 270, r: 28 },
              { x: 405, y: 420, r: 28 },
              { x: 705, y: 255, r: 28 },
              { x: 705, y: 420, r: 28 },
            ].map((tree, idx) => (
              <g key={idx}>
                <circle
                  cx={tree.x}
                  cy={tree.y}
                  r={tree.r}
                  fill="#6F9569"
                  fillOpacity="0.28"
                  stroke="#244D38"
                  strokeWidth="1"
                />
                <circle cx={tree.x} cy={tree.y} r="10" fill="#244D38" fillOpacity="0.55" />
                <text
                  x={tree.x}
                  y={tree.y + tree.r + 14}
                  textAnchor="middle"
                  fill="#5F665C"
                  fontSize="9"
                >
                  Cây xanh
                </text>
              </g>
            ))}

            <text
              x="555"
              y="335"
              textAnchor="middle"
              fill="#777D73"
              fontSize="12"
              letterSpacing="4"
            >
              KHÔNG GIAN ĐI BỘ TRUNG TÂM
            </text>

            {/* Bottom: Bảo tàng Quảng Trị */}
            <rect
              x="220"
              y="518"
              width="660"
              height="68"
              rx="4"
              fill="#E9E1D2"
              stroke="#244D38"
              strokeWidth="2"
            />
            <rect x="420" y="528" width="260" height="48" fill="#244D38" />
            <text
              x="550"
              y="557"
              textAnchor="middle"
              fill="#D9B86C"
              fontSize="15"
              fontWeight="700"
              letterSpacing="1.5"
            >
              BẢO TÀNG QUẢNG TRỊ
            </text>

            {/* Bottom-Right: Khu Sơ chế */}
            <rect
              x="928"
              y="506"
              width="124"
              height="74"
              rx="4"
              fill="#E9E1D2"
              stroke="#244D38"
              strokeWidth="1.5"
            />
            <text
              x="990"
              y="547"
              textAnchor="middle"
              fill="#202820"
              fontSize="12"
              fontWeight="700"
            >
              Khu Sơ chế
            </text>

            {/* Interactive Booth Nodes */}
            {booths.map((booth) => {
              const meta = BOOTH_STATUS_META[booth.status];
              const isMatch = filteredSet.has(booth.boothCode);
              const isSelected = selected?.boothCode === booth.boothCode;
              return (
                <g
                  key={booth.boothCode}
                  data-booth-node="true"
                  tabIndex={0}
                  role="button"
                  aria-label={`Gian hàng ${booth.boothCode} — ${meta.label}`}
                  onClick={() => setSelected(booth)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelected(booth);
                    }
                  }}
                  style={{
                    cursor: "pointer",
                    opacity: isMatch ? 1 : 0.25,
                  }}
                >
                  <rect
                    x={booth.positionX}
                    y={booth.positionY}
                    width={42}
                    height={42}
                    rx={4}
                    fill={meta.fillHex}
                    stroke={isSelected ? "#D9B86C" : meta.strokeHex}
                    strokeWidth={isSelected ? 3 : 1.5}
                  />
                  <text
                    x={booth.positionX + 21}
                    y={booth.positionY + 25}
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="12"
                    fontWeight="700"
                  >
                    {booth.boothCode}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      )}

      {/* Booth Detail Drawer / Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Chi tiết gian hàng ${selected.boothCode}`}
          className="fixed inset-0 z-50 flex justify-end bg-black/50"
          onClick={() => setSelected(null)}
        >
          <div
            className="flex h-full w-full max-w-md flex-col justify-between overflow-y-auto bg-ivory p-6 text-ink shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="space-y-5">
              <div className="flex items-start justify-between border-b border-forest/15 pb-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-widest text-sage">
                    Nhóm {selected.boothGroup} • {selected.widthM} × {selected.depthM} m
                  </span>
                  <h2 className="mt-1 font-serif text-3xl font-semibold text-forest">
                    Gian hàng {selected.boothCode}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Đóng thông tin gian hàng"
                  className="cursor-pointer border border-forest/20 p-2 hover:bg-beige"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div>
                <span
                  className={`inline-block border px-3 py-1 text-xs font-semibold ${
                    BOOTH_STATUS_META[selected.status].colorClass
                  }`}
                >
                  {BOOTH_STATUS_META[selected.status].label}
                </span>
                {selected.statusNote && (
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    {selected.statusNote}
                  </p>
                )}
              </div>

              {selected.isPublicProfile && selected.publicName ? (
                <div className="space-y-3 border border-forest/15 bg-white p-4">
                  <p className="text-xs font-semibold uppercase text-sage">
                    {selected.publicCategory || "Gian hàng tham gia"}
                  </p>
                  <p className="font-serif text-xl font-semibold">
                    {selected.publicName}
                  </p>
                  {selected.publicDescription && (
                    <p className="text-sm text-muted">
                      {selected.publicDescription}
                    </p>
                  )}
                </div>
              ) : (
                <div className="border border-forest/15 bg-white p-4 text-xs text-muted">
                  Thông tin đơn vị tham gia và sản phẩm trưng bày sẽ được công
                  khai sau khi Ban Tổ chức xác nhận hồ sơ hợp lệ.
                </div>
              )}

              {/* Live QR Code pointing to actual domain URL */}
              <div className="flex flex-col items-center border border-forest/15 bg-white p-5">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-forest">
                  QR Code Gian hàng {selected.boothCode}
                </p>
                <QRDisplay
                  qrToken={`${siteUrl}/gian-hang/${selected.boothCode}`}
                  ticketCode={`GIAN-${selected.boothCode}`}
                />
                <p className="mt-2 break-all text-center font-mono text-[11px] text-muted">
                  {siteUrl}/gian-hang/{selected.boothCode}
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-2.5 border-t border-forest/15 pt-4">
              <Link
                href={`/gian-hang/${selected.boothCode}`}
                className="flex w-full items-center justify-center gap-2 border border-forest bg-white px-5 py-3 text-xs font-bold uppercase tracking-wider text-forest hover:bg-beige"
              >
                Xem trang chi tiết gian hàng
                <ArrowRight className="h-4 w-4" />
              </Link>

              {allowRegistration &&
                (selected.status === "available" ||
                  selected.status === "pending") && (
                  <Link
                    href={`/register/exhibitor?booth=${encodeURIComponent(
                      selected.boothCode
                    )}`}
                    className="btn-secondary-green flex w-full items-center justify-center gap-2 px-5 py-3 text-xs uppercase tracking-wider"
                  >
                    Đăng ký gian hàng {selected.boothCode}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
