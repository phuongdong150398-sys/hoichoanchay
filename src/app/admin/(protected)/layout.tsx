import { requireStaffRole } from "@/lib/permissions/rbac";
import { AdminShell } from "@/components/admin/AdminShell";

export default async function ProtectedAdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await requireStaffRole([
    "admin",
    "content_editor",
    "registration_manager",
    "payment_manager",
    "checkin_staff",
  ]);

  return <AdminShell session={session}>{children}</AdminShell>;
}
