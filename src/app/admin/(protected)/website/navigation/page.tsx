import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { requireStaffRole } from "@/lib/permissions/rbac";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { SITE_CONFIG } from "@/config/site";
import {
  deleteWebsiteNavAction,
  upsertWebsiteNavAction,
} from "@/features/admin/cms-actions";

export default async function AdminWebsiteNavigationPage() {
  await requireStaffRole(["admin", "content_editor"]);
  const supabase = await createSupabaseServerClient();

  let dbNavs: Array<{
    id: string;
    location: string;
    label: string;
    href: string;
    sort_order: number;
  }> = [];

  if (supabase) {
    const { data } = await supabase
      .from("website_navigation")
      .select("*")
      .order("sort_order");
    dbNavs = data ?? [];
  }

  return (
    <div className="space-y-6">
      <Link
        href="/admin/website"
        className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-forest hover:underline"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Quay lại Website CMS
      </Link>

      <h1 className="font-serif text-3xl font-semibold">
        Quản lý Điều hướng (Header & Footer)
      </h1>

      <form
        action={upsertWebsiteNavAction}
        className="grid gap-4 border border-forest/20 bg-white p-6 text-ink sm:grid-cols-12"
      >
        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold uppercase">Vị trí</label>
          <select
            name="location"
            className="mt-1 w-full border border-forest/20 px-3 py-2 text-sm"
          >
            <option value="header">Header</option>
            <option value="footer">Footer</option>
          </select>
        </div>
        <div className="sm:col-span-4">
          <label className="block text-xs font-semibold uppercase">
            Tên hiển thị *
          </label>
          <input
            name="label"
            required
            placeholder="VD: Thực đơn Buffet"
            className="mt-1 w-full border border-forest/20 px-3 py-2 text-sm"
          />
        </div>
        <div className="sm:col-span-4">
          <label className="block text-xs font-semibold uppercase">
            Đường dẫn *
          </label>
          <input
            name="href"
            required
            placeholder="/activities/dai-tiec-buffet-thuan-chay-40-mon"
            className="mt-1 w-full border border-forest/20 px-3 py-2 font-mono text-sm"
          />
        </div>
        <div className="flex items-end sm:col-span-2">
          <button
            type="submit"
            className="w-full cursor-pointer bg-forest px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white"
          >
            + Thêm link
          </button>
        </div>
      </form>

      {dbNavs.length > 0 && (
        <div className="border border-forest/15 bg-white p-6 text-ink">
          <h2 className="font-serif text-xl font-semibold">
            Menu tùy chỉnh (Supabase)
          </h2>
          <ul className="mt-4 divide-y divide-forest/10 text-sm">
            {dbNavs.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between py-2.5"
              >
                <div>
                  <span className="mr-2 font-mono text-xs uppercase text-muted">
                    [{item.location}]
                  </span>
                  <span className="font-medium">{item.label}</span>{" "}
                  <span className="font-mono text-xs text-forest">
                    {item.href}
                  </span>
                </div>
                <form action={deleteWebsiteNavAction}>
                  <input type="hidden" name="id" value={item.id} />
                  <button
                    type="submit"
                    className="cursor-pointer text-xs font-semibold text-red-700 hover:underline"
                  >
                    Xóa
                  </button>
                </form>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="border border-forest/15 bg-white p-6 text-ink">
        <h2 className="font-serif text-xl font-semibold">
          Menu Header mặc định
        </h2>
        <ul className="mt-4 divide-y divide-forest/10 text-sm">
          {SITE_CONFIG.navLinks.map((item) => (
            <li key={item.href} className="flex justify-between py-2.5">
              <span className="font-medium">{item.label}</span>
              <span className="font-mono text-xs text-forest">{item.href}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
