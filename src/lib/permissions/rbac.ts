import { redirect } from "next/navigation";
import {
  createSupabaseAdminClient,
  createSupabaseServerClient,
} from "@/lib/supabase/server";
import {
  ROLE_LABELS,
  hasAnyRole,
  type StaffRole,
  type StaffSession,
} from "@/lib/permissions/roles";

export { ROLE_LABELS, hasAnyRole, type StaffRole, type StaffSession };

export async function getStaffSession(): Promise<StaffSession | null> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return null;

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) return null;

  // Use admin client if configured to reliably read RBAC tables after verifying JWT above,
  // falling back to the user-scoped SSR client.
  const reader = createSupabaseAdminClient() ?? supabase;

  const { data: profile } = await reader
    .from("profiles")
    .select("full_name, is_active")
    .eq("id", user.id)
    .single();

  if (profile && profile.is_active === false) {
    return null;
  }

  const { data: roleRows } = await reader
    .from("user_roles")
    .select("role")
    .eq("user_id", user.id);

  const roles = (roleRows ?? []).map((r) => r.role as StaffRole);
  if (roles.length === 0) return null;

  return {
    userId: user.id,
    email: user.email ?? "",
    fullName: profile?.full_name || user.email || "Nhân sự",
    roles,
  };
}

export async function requireStaffRole(
  allowedRoles: StaffRole[]
): Promise<StaffSession> {
  const session = await getStaffSession();
  if (!session) {
    redirect("/admin/login");
  }
  if (!hasAnyRole(session.roles, allowedRoles)) {
    redirect("/admin?forbidden=1");
  }
  return session;
}
