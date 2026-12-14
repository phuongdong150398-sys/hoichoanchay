import { requireStaffRole } from "@/lib/permissions/rbac";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { QRCheckinClient } from "@/components/checkin/QRCheckinClient";

export default async function AdminCheckinPage() {
  await requireStaffRole(["admin", "checkin_staff"]);
  const supabase = await createSupabaseServerClient();

  let logs: Array<{
    id: string;
    result: string;
    notes: string;
    scanned_at: string;
  }> = [];

  if (supabase) {
    const { data } = await supabase
      .from("checkin_logs")
      .select("id, result, notes, scanned_at")
      .order("scanned_at", { ascending: false })
      .limit(15);
    logs = data ?? [];
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-serif text-3xl font-semibold text-ink">
          Check-in Vé điện tử QR
        </h1>
        <p className="mt-1 text-sm text-muted">
          Tối ưu cho thiết bị di động. Mọi lượt quét được đối chiếu trực tiếp với
          máy chủ và khóa giao dịch chống check-in trùng.
        </p>
      </div>

      <QRCheckinClient />

      <div className="border border-forest/15 bg-white p-6">
        <h2 className="font-serif text-xl font-semibold text-ink">
          Nhật ký Check-in gần nhất
        </h2>
        <div className="mt-4 divide-y divide-forest/10 text-sm">
          {logs.length === 0 ? (
            <p className="py-4 text-muted">Chưa có lượt check-in nào.</p>
          ) : (
            logs.map((log) => (
              <div
                key={log.id}
                className="flex flex-col justify-between gap-1 py-2.5 sm:flex-row sm:items-center"
              >
                <span className="font-medium">
                  [{log.result.toUpperCase()}] {log.notes}
                </span>
                <span className="text-xs text-muted">
                  {new Date(log.scanned_at).toLocaleString("vi-VN", {
                    timeZone: "Asia/Ho_Chi_Minh",
                  })}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
