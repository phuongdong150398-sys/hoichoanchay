import Link from "next/link";
import { Copy, ExternalLink, Edit3 } from "lucide-react";
import { requireStaffRole } from "@/lib/permissions/rbac";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import {
  createFormAction,
  duplicateFormAction,
} from "@/features/admin/form-actions";

export default async function AdminFormsPage() {
  await requireStaffRole(["admin", "registration_manager"]);
  const supabase = await createSupabaseServerClient();

  let forms: Array<{
    id: string;
    slug: string;
    title: string;
    status: string;
    max_registrations: number | null;
    updated_at: string;
  }> = [];

  if (supabase) {
    const { data } = await supabase
      .from("registration_forms")
      .select("id, slug, title, status, max_registrations, updated_at")
      .order("updated_at", { ascending: false });
    forms = data ?? [];
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-serif text-3xl font-semibold">
          Dynamic Form Builder
        </h1>
        <p className="mt-1 text-sm text-muted">
          Tạo và chỉnh sửa biểu mẫu đăng ký trực quan, gắn giới hạn chỗ, chống
          trùng và phát hành vé QR tự động tại <code>/register/[slug]</code>.
        </p>
      </div>

      {/* Create New Form */}
      <form
        action={createFormAction}
        className="grid gap-4 border border-forest/15 bg-white p-6 text-ink sm:grid-cols-12"
      >
        <div className="sm:col-span-4">
          <label className="block text-xs font-semibold uppercase">
            Tên biểu mẫu *
          </label>
          <input
            name="title"
            required
            placeholder="VD: Đăng ký Workshop Gian bếp xanh"
            className="mt-1.5 w-full border border-forest/20 px-3 py-2 text-sm"
          />
        </div>
        <div className="sm:col-span-3">
          <label className="block text-xs font-semibold uppercase">
            Slug URL *
          </label>
          <input
            name="slug"
            required
            placeholder="workshop-gian-bep-xanh"
            className="mt-1.5 w-full border border-forest/20 px-3 py-2 font-mono text-sm"
          />
        </div>
        <div className="sm:col-span-3">
          <label className="block text-xs font-semibold uppercase">
            Mô tả ngắn
          </label>
          <input
            name="description"
            placeholder="Mô tả biểu mẫu..."
            className="mt-1.5 w-full border border-forest/20 px-3 py-2 text-sm"
          />
        </div>
        <div className="flex items-end sm:col-span-2">
          <button
            type="submit"
            className="w-full cursor-pointer bg-forest px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-forest-dark"
          >
            + Tạo Form
          </button>
        </div>
      </form>

      {/* Existing Forms List */}
      <div className="overflow-x-auto border border-forest/15 bg-white text-ink">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-forest/15 bg-beige/50 text-xs uppercase tracking-wider text-muted">
            <tr>
              <th className="px-4 py-3">Tên biểu mẫu</th>
              <th className="px-4 py-3">URL công khai</th>
              <th className="px-4 py-3">Trạng thái</th>
              <th className="px-4 py-3">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-forest/10">
            {forms.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-muted">
                  Chưa có biểu mẫu động nào. Hãy tạo biểu mẫu đầu tiên ở trên.
                </td>
              </tr>
            ) : (
              forms.map((f) => (
                <tr key={f.id}>
                  <td className="px-4 py-3.5 font-medium">{f.title}</td>
                  <td className="px-4 py-3.5 font-mono text-xs text-forest">
                    /register/{f.slug}
                  </td>
                  <td className="px-4 py-3.5 text-xs font-semibold uppercase">
                    {f.status}
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <Link
                        href={`/admin/forms/${f.id}`}
                        className="inline-flex items-center gap-1 bg-forest px-3 py-1.5 text-xs font-semibold text-white"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                        Chỉnh sửa
                      </Link>
                      {f.status === "published" && (
                        <Link
                          href={`/register/${f.slug}`}
                          target="_blank"
                          className="inline-flex items-center gap-1 border border-forest/20 px-3 py-1.5 text-xs font-semibold text-forest"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          Mở URL
                        </Link>
                      )}
                      <form action={duplicateFormAction}>
                        <input type="hidden" name="formId" value={f.id} />
                        <button
                          type="submit"
                          className="inline-flex cursor-pointer items-center gap-1 border border-forest/20 px-3 py-1.5 text-xs font-semibold"
                        >
                          <Copy className="h-3.5 w-3.5" />
                          Nhân bản
                        </button>
                      </form>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
