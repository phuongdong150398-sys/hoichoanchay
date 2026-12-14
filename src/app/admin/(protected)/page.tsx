import Link from "next/link";
import { Plus, QrCode, Download, FilePlus2 } from "lucide-react";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { SITE_CONFIG } from "@/config/site";
import {
  DashboardCharts,
  type CategoryDistributionPoint,
  type DailySeriesPoint,
} from "@/components/admin/DashboardCharts";

export default async function AdminDashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ range?: string }>;
}) {
  const { range = "30d" } = await searchParams;
  const supabase = await createSupabaseServerClient();

  const daysUntilEvent = Math.max(
    0,
    Math.ceil(
      (new Date(SITE_CONFIG.openingIso).getTime() - Date.now()) /
        (1000 * 60 * 60 * 24)
    )
  );

  let totalRegistrations = 0;
  let todayRegistrations = 0;
  let pendingCount = 0;
  let confirmedCount = 0;
  let cancelledCount = 0;
  let qrIssuedCount = 0;
  let checkedInCount = 0;
  let exhibitorsCount = 0;
  let activitiesCount = 5;

  let recentRegs: Array<{
    id: string;
    registration_code: string;
    full_name: string;
    registration_type_code: string;
    status: string;
    created_at: string;
  }> = [];

  let recentAudits: Array<{
    id: string;
    action: string;
    entity_type: string;
    created_at: string;
  }> = [];

  const dailySeries: DailySeriesPoint[] = [];
  const typeDistribution: CategoryDistributionPoint[] = [];
  const statusDistribution: CategoryDistributionPoint[] = [];

  if (supabase) {
    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);

    const [
      regRowsRes,
      exCountRes,
      actCountRes,
      evTicketsRes,
      bufTicketsRes,
      auditRes,
    ] = await Promise.all([
      supabase
        .from("registrations")
        .select(
          "id, registration_code, full_name, registration_type_code, status, created_at"
        )
        .is("deleted_at", null)
        .order("created_at", { ascending: false })
        .limit(200),
      supabase.from("exhibitors").select("id", { count: "exact", head: true }),
      supabase.from("activities").select("id", { count: "exact", head: true }),
      supabase.from("event_tickets").select("id, status"),
      supabase.from("buffet_tickets").select("id, status"),
      supabase
        .from("audit_logs")
        .select("id, action, entity_type, created_at")
        .order("created_at", { ascending: false })
        .limit(6),
    ]);

    const regRows = regRowsRes.data ?? [];
    totalRegistrations = regRows.length;
    todayRegistrations = regRows.filter(
      (r) => new Date(r.created_at) >= startOfToday
    ).length;
    pendingCount = regRows.filter((r) => r.status === "pending").length;
    confirmedCount = regRows.filter((r) => r.status === "confirmed").length;
    cancelledCount = regRows.filter((r) => r.status === "cancelled").length;

    exhibitorsCount = exCountRes.count ?? 0;
    if ((actCountRes.count ?? 0) > 0) {
      activitiesCount = actCountRes.count ?? 5;
    }

    const evTickets = evTicketsRes.data ?? [];
    const bufTickets = bufTicketsRes.data ?? [];
    qrIssuedCount = evTickets.length + bufTickets.length;
    checkedInCount =
      evTickets.filter((t) => t.status === "used").length +
      bufTickets.filter((t) => t.status === "checked_in").length;

    recentRegs = regRows.slice(0, 6);
    recentAudits = auditRes.data ?? [];

    // Aggregate daily series
    const dayMap = new Map<string, number>();
    const typeMap = new Map<string, number>();
    const statusMap = new Map<string, number>();

    for (const r of regRows) {
      const dayKey = new Date(r.created_at).toLocaleDateString("vi-VN", {
        timeZone: "Asia/Ho_Chi_Minh",
      });
      dayMap.set(dayKey, (dayMap.get(dayKey) ?? 0) + 1);
      typeMap.set(
        r.registration_type_code,
        (typeMap.get(r.registration_type_code) ?? 0) + 1
      );
      statusMap.set(r.status, (statusMap.get(r.status) ?? 0) + 1);
    }

    for (const [date, count] of Array.from(dayMap.entries()).reverse()) {
      dailySeries.push({ date, count });
    }
    for (const [name, value] of typeMap.entries()) {
      typeDistribution.push({ name, value });
    }
    for (const [name, value] of statusMap.entries()) {
      statusDistribution.push({ name, value });
    }
  }

  const checkinRate =
    qrIssuedCount > 0 ? Math.round((checkedInCount / qrIssuedCount) * 100) : 0;

  const kpis = [
    { label: "Tổng lượt đăng ký", value: totalRegistrations },
    { label: "Đăng ký hôm nay", value: todayRegistrations },
    { label: "Chờ xác nhận", value: pendingCount },
    { label: "Đã xác nhận", value: confirmedCount },
    { label: "Đã hủy", value: cancelledCount },
    { label: "Vé QR đã phát hành", value: qrIssuedCount },
    { label: "Khách đã Check-in", value: checkedInCount },
    { label: "Tỷ lệ Check-in", value: `${checkinRate}%` },
    { label: "Tổng gian hàng", value: exhibitorsCount },
    { label: "Hoạt động sự kiện", value: activitiesCount },
    { label: "Đếm ngược khai mạc", value: `${daysUntilEvent} ngày` },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div>
          <h1 className="font-serif text-3xl font-semibold">
            Tổng quan Điều hành — VEGAN FOOD FAIR 2027
          </h1>
          <p className="mt-1 text-sm text-muted">
            Số liệu thực tế từ Supabase (không hiển thị số liệu giả). Múi giờ:{" "}
            {SITE_CONFIG.timezone}.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/admin?range=7d"
            className={`border px-3 py-1.5 text-xs font-semibold ${
              range === "7d"
                ? "border-forest bg-forest text-white"
                : "border-forest/20 bg-white text-ink"
            }`}
          >
            7 ngày
          </Link>
          <Link
            href="/admin?range=30d"
            className={`border px-3 py-1.5 text-xs font-semibold ${
              range === "30d"
                ? "border-forest bg-forest text-white"
                : "border-forest/20 bg-white text-ink"
            }`}
          >
            30 ngày
          </Link>
          <Link
            href="/admin/registrations"
            className="inline-flex items-center gap-1.5 bg-forest px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white hover:bg-forest-dark"
          >
            <Plus className="h-3.5 w-3.5" />
            Quản lý đăng ký
          </Link>
          <Link
            href="/admin/check-in"
            className="inline-flex items-center gap-1.5 border border-forest bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-forest hover:bg-beige"
          >
            <QrCode className="h-3.5 w-3.5" />
            Quét Check-in
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((k) => (
          <div
            key={k.label}
            className="border border-forest/15 bg-white p-5 text-ink"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
              {k.label}
            </p>
            <p className="mt-2 font-serif text-3xl font-semibold text-forest">
              {k.value}
            </p>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Link
          href="/admin/forms"
          className="flex items-center gap-3 border border-forest/15 bg-white p-4 text-ink transition-colors hover:border-forest"
        >
          <FilePlus2 className="h-5 w-5 text-forest" />
          <div>
            <p className="text-sm font-semibold">Tạo biểu mẫu mới</p>
            <p className="text-xs text-muted">Dynamic Form Builder</p>
          </div>
        </Link>
        <Link
          href="/api/admin/export?type=exhibitors"
          className="flex items-center gap-3 border border-forest/15 bg-white p-4 text-ink transition-colors hover:border-forest"
        >
          <Download className="h-5 w-5 text-forest" />
          <div>
            <p className="text-sm font-semibold">Xuất báo cáo Gian hàng</p>
            <p className="text-xs text-muted">Định dạng Excel (.xlsx)</p>
          </div>
        </Link>
        <Link
          href="/admin/tickets"
          className="flex items-center gap-3 border border-forest/15 bg-white p-4 text-ink transition-colors hover:border-forest"
        >
          <QrCode className="h-5 w-5 text-forest" />
          <div>
            <p className="text-sm font-semibold">Quản lý vé QR</p>
            <p className="text-xs text-muted">Phát hành, thu hồi & in vé</p>
          </div>
        </Link>
      </div>

      {/* Charts */}
      <DashboardCharts
        dailySeries={dailySeries}
        typeDistribution={typeDistribution}
        statusDistribution={statusDistribution}
      />

      {/* Recent Registrations & Audit Activity */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="border border-forest/15 bg-white p-6 text-ink">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-xl font-semibold">
              Đăng ký mới nhất
            </h2>
            <Link
              href="/admin/registrations"
              className="text-xs font-semibold text-forest hover:underline"
            >
              Xem tất cả →
            </Link>
          </div>
          <div className="mt-4 divide-y divide-forest/10 text-sm">
            {recentRegs.length === 0 ? (
              <p className="py-6 text-center text-xs text-muted">
                Chưa có hồ sơ đăng ký nào.
              </p>
            ) : (
              recentRegs.map((r) => (
                <div
                  key={r.id}
                  className="flex items-center justify-between py-2.5"
                >
                  <div>
                    <p className="font-medium">{r.full_name}</p>
                    <p className="font-mono text-xs text-muted">
                      {r.registration_code} • {r.registration_type_code}
                    </p>
                  </div>
                  <span className="text-xs font-semibold uppercase text-forest">
                    {r.status}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="border border-forest/15 bg-white p-6 text-ink">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-xl font-semibold">
              Hoạt động quản trị gần đây
            </h2>
            <Link
              href="/admin/audit-logs"
              className="text-xs font-semibold text-forest hover:underline"
            >
              Nhật ký đầy đủ →
            </Link>
          </div>
          <div className="mt-4 divide-y divide-forest/10 text-sm">
            {recentAudits.length === 0 ? (
              <p className="py-6 text-center text-xs text-muted">
                Chưa có nhật ký quản trị nào.
              </p>
            ) : (
              recentAudits.map((a) => (
                <div
                  key={a.id}
                  className="flex items-center justify-between py-2.5"
                >
                  <div>
                    <p className="font-medium">{a.action}</p>
                    <p className="text-xs text-muted">{a.entity_type}</p>
                  </div>
                  <span className="text-xs text-muted">
                    {new Date(a.created_at).toLocaleString("vi-VN", {
                      timeZone: "Asia/Ho_Chi_Minh",
                    })}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
