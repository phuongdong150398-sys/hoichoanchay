import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { requireStaffRole } from "@/lib/permissions/rbac";
import { SITE_CONFIG } from "@/config/site";

export default async function AdminWebsiteNavigationPage() {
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

      <h1 className="font-serif text-3xl font-semibold">
        Quản lý Điều hướng (Header & Footer)
      </h1>

      <div className="border border-forest/15 bg-white p-6 text-ink">
        <h2 className="font-serif text-xl font-semibold">Menu Header</h2>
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
