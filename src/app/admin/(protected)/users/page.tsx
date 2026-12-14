import { ROLE_LABELS, requireStaffRole } from "@/lib/permissions/rbac";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { updateUserRoleAction } from "@/features/admin/actions";
import {
  createStaffUserAction,
  toggleStaffActiveAction,
} from "@/features/admin/cms-actions";

export default async function AdminUsersPage() {
  const session = await requireStaffRole(["admin"]);
  const supabase = await createSupabaseServerClient();

  let profiles: Array<{
    id: string;
    full_name: string;
    email: string | null;
    is_active: boolean;
    user_roles: Array<{ role: string }>;
  }> = [];

  if (supabase) {
    const { data } = await supabase
      .from("profiles")
      .select("id, full_name, email, is_active, user_roles(role)")
      .order("created_at", { ascending: false });
    profiles = (data as typeof profiles) ?? [];
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-serif text-3xl font-semibold">
          Quản lý Tài khoản & Phân quyền (RBAC)
        </h1>
        <p className="mt-1 text-sm text-muted">
          Tạo tài khoản nhân sự, phân quyền theo vai trò và khóa/mở quyền truy
          cập.
        </p>
      </div>

      {/* Create Staff User */}
      <form
        action={createStaffUserAction}
        className="grid gap-4 border border-forest/20 bg-white p-6 text-ink sm:grid-cols-12"
      >
        <div className="sm:col-span-3">
          <label className="block text-xs font-semibold uppercase">
            Họ tên nhân sự *
          </label>
          <input
            name="fullName"
            required
            placeholder="Nguyễn Văn B"
            className="mt-1 w-full border border-forest/20 px-3 py-2 text-sm"
          />
        </div>
        <div className="sm:col-span-3">
          <label className="block text-xs font-semibold uppercase">
            Email *
          </label>
          <input
            name="email"
            type="email"
            required
            placeholder="nhanvien@genkanvegan.vn"
            className="mt-1 w-full border border-forest/20 px-3 py-2 text-sm"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold uppercase">
            Mật khẩu (≥ 6 ký tự) *
          </label>
          <input
            name="password"
            type="password"
            minLength={6}
            required
            className="mt-1 w-full border border-forest/20 px-3 py-2 text-sm"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold uppercase">
            Vai trò
          </label>
          <select
            name="role"
            defaultValue="checkin_staff"
            className="mt-1 w-full border border-forest/20 px-2.5 py-2 text-xs"
          >
            {Object.entries(ROLE_LABELS).map(([k, label]) => (
              <option key={k} value={k}>
                {label}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-end sm:col-span-2">
          <button
            type="submit"
            className="w-full cursor-pointer bg-forest px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-forest-dark"
          >
            + Tạo nhân sự
          </button>
        </div>
      </form>

      <div className="overflow-x-auto border border-forest/15 bg-white text-ink">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-forest/15 bg-beige/50 text-xs uppercase tracking-wider text-muted">
            <tr>
              <th className="px-4 py-3">Nhân sự</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Vai trò hiện tại</th>
              <th className="px-4 py-3">Cập nhật vai trò</th>
              <th className="px-4 py-3">Trạng thái</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-forest/10">
            {profiles.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-muted">
                  Chưa có tài khoản nhân sự nào trong hệ thống.
                </td>
              </tr>
            ) : (
              profiles.map((p) => {
                const currentRole = p.user_roles[0]?.role ?? "checkin_staff";
                return (
                  <tr key={p.id}>
                    <td className="px-4 py-3 font-medium">{p.full_name}</td>
                    <td className="px-4 py-3 text-xs text-muted">
                      {p.email ?? "—"}
                    </td>
                    <td className="px-4 py-3 text-xs font-semibold text-forest">
                      {ROLE_LABELS[currentRole as keyof typeof ROLE_LABELS] ??
                        currentRole}
                    </td>
                    <td className="px-4 py-3">
                      <form
                        action={updateUserRoleAction}
                        className="flex items-center gap-2"
                      >
                        <input type="hidden" name="userId" value={p.id} />
                        <select
                          name="role"
                          defaultValue={currentRole}
                          className="border border-forest/20 px-2.5 py-1.5 text-xs"
                        >
                          {Object.entries(ROLE_LABELS).map(([k, label]) => (
                            <option key={k} value={k}>
                              {label}
                            </option>
                          ))}
                        </select>
                        <button
                          type="submit"
                          className="cursor-pointer bg-forest px-3 py-1.5 text-xs font-semibold text-white"
                        >
                          Lưu
                        </button>
                      </form>
                    </td>
                    <td className="px-4 py-3">
                      {p.id === session.userId ? (
                        <span className="text-xs font-semibold text-forest">
                          Đang đăng nhập
                        </span>
                      ) : (
                        <form action={toggleStaffActiveAction}>
                          <input type="hidden" name="userId" value={p.id} />
                          <input
                            type="hidden"
                            name="nextActive"
                            value={p.is_active ? "false" : "true"}
                          />
                          <button
                            type="submit"
                            className={`cursor-pointer border px-2.5 py-1 text-xs font-semibold ${
                              p.is_active
                                ? "border-forest text-forest"
                                : "border-red-300 text-red-700"
                            }`}
                          >
                            {p.is_active ? "Đang hoạt động" : "Đã khóa"}
                          </button>
                        </form>
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
