import { requireStaffRole } from "@/lib/permissions/rbac";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { DashboardCharts } from "@/components/admin/DashboardCharts";

export default async function AdminAnalyticsPage() {
  await requireStaffRole(["admin", "registration_manager", "payment_manager"]);
  const supabase = await createSupabaseServerClient();

  let total = 0;
  let checkedIn = 0;
  const typeMap = new Map<string, number>();
  const statusMap = new Map<string, number>();
  const dayMap = new Map<string, number>();

  if (supabase) {
    const { data: regs } = await supabase
      .from("registrations")
      .select("registration_type_code, status, created_at")
      .is("deleted_at", null);

    total = (regs ?? []).length;
    for (const r of regs ?? []) {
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

    const { count } = await supabase
      .from("event_tickets")
      .select("id", { count: "exact", head: true })
      .eq("status", "used");
    checkedIn = count ?? 0;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-semibold">
          Phân tích & Báo cáo Sự kiện
        </h1>
        <p className="mt-1 text-sm text-muted">
          Tổng hợp theo ngày, loại đăng ký, trạng thái và tiến độ check-in (tổng{" "}
          {total} hồ sơ, {checkedIn} vé đã check-in).
        </p>
      </div>

      <DashboardCharts
        dailySeries={Array.from(dayMap.entries()).map(([date, count]) => ({
          date,
          count,
        }))}
        typeDistribution={Array.from(typeMap.entries()).map(([name, value]) => ({
          name,
          value,
        }))}
        statusDistribution={Array.from(statusMap.entries()).map(
          ([name, value]) => ({ name, value })
        )}
      />
    </div>
  );
}
