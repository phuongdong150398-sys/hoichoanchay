import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { requireStaffRole } from "@/lib/permissions/rbac";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export default async function AdminWebsitePagesPage() {
  await requireStaffRole(["admin", "content_editor"]);
  const supabase = await createSupabaseServerClient();

  let pages: Array<{ id: string; slug: string; title: string; is_published: boolean }> = [];
  if (supabase) {
    const { data } = await supabase
      .from("website_pages")
      .select("id, slug, title, is_published");
    pages = data ?? [];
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
        Quản lý Trang nội dung
      </h1>

      <div className="border border-forest/15 bg-white p-6 text-ink text-sm">
        {pages.length === 0 ? (
          <p className="text-muted">
            Các trang mặc định (/activities, /schedule, /exhibitors, /privacy,
            /terms) đang hiển thị từ cấu trúc chuẩn. Có thể thêm trang tùy chỉnh
            vào bảng <code>website_pages</code>.
          </p>
        ) : (
          <ul className="divide-y divide-forest/10">
            {pages.map((p) => (
              <li key={p.id} className="flex justify-between py-2.5">
                <span className="font-medium">{p.title}</span>
                <span className="font-mono text-xs text-forest">/{p.slug}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
