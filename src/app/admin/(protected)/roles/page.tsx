import { ROLE_LABELS, requireStaffRole } from "@/lib/permissions/rbac";

const ROLE_DESCRIPTIONS: Record<string, string[]> = {
  admin: [
    "Toàn quyền điều hành hệ thống",
    "Quản lý nhân sự, phân quyền, cài đặt & nhật ký audit",
  ],
  content_editor: [
    "Quản lý hoạt động, lịch trình 3 ngày, đối tác, tin tức & media",
    "Không truy cập dữ liệu tài chính & phân quyền",
  ],
  registration_manager: [
    "Quản lý hồ sơ đăng ký, Dynamic Form Builder & Sơ đồ gian hàng",
    "Xuất/nhập danh sách CSV/Excel",
  ],
  payment_manager: [
    "Quản lý đơn Buffet, đối soát chuyển khoản & phát hành vé QR",
    "Xem báo cáo doanh thu",
  ],
  checkin_staff: [
    "Quét mã QR bằng camera/thiết bị di động",
    "Tra cứu vé & xem nhật ký check-in",
  ],
};

export default async function AdminRolesPage() {
  await requireStaffRole(["admin"]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-semibold">
          Vai trò & Ma trận Phân quyền (RBAC)
        </h1>
        <p className="mt-1 text-sm text-muted">
          Hệ thống áp dụng nguyên tắc đặc quyền tối thiểu (Least Privilege)
          phía server và Supabase RLS.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {Object.entries(ROLE_LABELS).map(([key, label]) => (
          <div
            key={key}
            className="border border-forest/15 bg-white p-6 text-ink"
          >
            <p className="font-mono text-xs font-semibold text-forest">{key}</p>
            <h2 className="mt-1 font-serif text-xl font-semibold">{label}</h2>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-xs text-muted">
              {(ROLE_DESCRIPTIONS[key] ?? []).map((desc) => (
                <li key={desc}>{desc}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
