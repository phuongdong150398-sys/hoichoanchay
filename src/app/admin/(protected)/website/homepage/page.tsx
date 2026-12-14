import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { requireStaffRole } from "@/lib/permissions/rbac";
import { SITE_CONFIG } from "@/config/site";
import { EVENT_STATS } from "@/data/event-content";

export default async function AdminWebsiteHomepagePage() {
  await requireStaffRole(["admin", "content_editor"]);

  return (
    <div className="space-y-6">
      <Link
        href="/admin/website"
        className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-forest hover:underline"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Quay lại Website CMS
      </Link>

      <div>
        <h1 className="font-serif text-3xl font-semibold">
          Cấu hình Nội dung Trang chủ
        </h1>
        <p className="mt-1 text-sm text-muted">
          Thông điệp chính: {SITE_CONFIG.theme} • {SITE_CONFIG.slogan}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {EVENT_STATS.map((s) => (
          <div
            key={s.unit}
            className="border border-forest/15 bg-white p-5 text-ink"
          >
            <p className="font-serif text-3xl font-semibold text-forest">
              {s.value}
            </p>
            <p className="mt-1 text-xs font-semibold uppercase">{s.unit}</p>
            <p className="mt-1 text-xs text-muted">{s.note}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
