"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireStaffRole, type StaffRole } from "@/lib/permissions/rbac";
import { createSupabaseAdminClient } from "@/lib/supabase/server";
import { verifyOrderPaymentAndIssueTickets } from "@/lib/payments/provider";
import { writeAuditLog } from "@/lib/audit/log";

const exhibitorStatusSchema = z.object({
  id: z.string().uuid(),
  status: z.enum([
    "submitted",
    "under_review",
    "need_info",
    "approved",
    "rejected",
  ]),
  adminNotes: z.string().max(1000).optional().default(""),
});

export async function updateExhibitorStatusAction(formData: FormData) {
  const session = await requireStaffRole(["admin", "registration_manager"]);
  const parsed = exhibitorStatusSchema.safeParse({
    id: formData.get("id"),
    status: formData.get("status"),
    adminNotes: formData.get("adminNotes") ?? "",
  });

  if (!parsed.success) return;

  const admin = createSupabaseAdminClient();
  if (!admin) return;

  const { data: oldRow } = await admin
    .from("exhibitors")
    .select("status, admin_notes")
    .eq("id", parsed.data.id)
    .single();

  await admin
    .from("exhibitors")
    .update({
      status: parsed.data.status,
      admin_notes: parsed.data.adminNotes,
    })
    .eq("id", parsed.data.id);

  await writeAuditLog({
    actorId: session.userId,
    action: "update_exhibitor_status",
    entityType: "exhibitors",
    entityId: parsed.data.id,
    oldData: oldRow,
    newData: { status: parsed.data.status, admin_notes: parsed.data.adminNotes },
  });

  revalidatePath("/admin/exhibitors");
  revalidatePath("/admin");
}

const manualVerifySchema = z.object({
  orderId: z.string().uuid(),
  providerTxId: z.string().trim().min(3),
  amountVnd: z.coerce.number().int().min(0),
});

export async function verifyBuffetPaymentAction(formData: FormData) {
  const session = await requireStaffRole(["admin", "payment_manager"]);
  const parsed = manualVerifySchema.safeParse({
    orderId: formData.get("orderId"),
    providerTxId: formData.get("providerTxId"),
    amountVnd: formData.get("amountVnd"),
  });

  if (!parsed.success) return;

  await verifyOrderPaymentAndIssueTickets({
    orderId: parsed.data.orderId,
    provider: "manual_bank",
    providerTxId: parsed.data.providerTxId,
    amountVnd: parsed.data.amountVnd,
    verifiedByStaffId: session.userId,
    rawPayload: { verified_via: "admin_manual_action" },
  });

  revalidatePath("/admin/buffet/orders");
  revalidatePath("/admin/buffet/tickets");
  revalidatePath("/admin");
}

export async function cancelBuffetOrderAction(formData: FormData) {
  const session = await requireStaffRole(["admin", "payment_manager"]);
  const orderId = String(formData.get("orderId") ?? "");
  const nextStatus = String(formData.get("nextStatus") ?? "cancelled");
  if (!orderId || !["cancelled", "refunded"].includes(nextStatus)) return;

  const admin = createSupabaseAdminClient();
  if (!admin) return;

  await admin
    .from("buffet_orders")
    .update({ status: nextStatus })
    .eq("id", orderId);

  await admin
    .from("buffet_tickets")
    .update({ status: nextStatus })
    .eq("order_id", orderId)
    .neq("status", "checked_in");

  await writeAuditLog({
    actorId: session.userId,
    action: "update_buffet_order_status",
    entityType: "buffet_orders",
    entityId: orderId,
    newData: { status: nextStatus },
  });

  revalidatePath("/admin/buffet/orders");
  revalidatePath("/admin/buffet/tickets");
}

export async function updateEventSettingsAction(formData: FormData) {
  const session = await requireStaffRole(["admin"]);
  const admin = createSupabaseAdminClient();
  if (!admin) return;

  const { data: current } = await admin
    .from("event_settings")
    .select("id")
    .limit(1)
    .single();
  if (!current) return;

  const payload = {
    venue_name: String(formData.get("venueName") ?? "Bảo tàng Quảng Trị"),
    venue_address: String(
      formData.get("venueAddress") ??
        "08 Hùng Vương, phường Đồng Hới, tỉnh Quảng Trị"
    ),
    is_venue_confirmed: formData.get("isVenueConfirmed") === "on",
    exhibitor_reg_open: formData.get("exhibitorRegOpen") === "on",
    buffet_reg_open: formData.get("buffetRegOpen") === "on",
    runner_reg_open: formData.get("runnerRegOpen") === "on",
    show_buffet_prices: formData.get("showBuffetPrices") === "on",
  };

  await admin.from("event_settings").update(payload).eq("id", current.id);

  await writeAuditLog({
    actorId: session.userId,
    action: "update_event_settings",
    entityType: "event_settings",
    entityId: current.id,
    newData: payload,
  });

  revalidatePath("/admin/settings");
}

export async function updateUserRoleAction(formData: FormData) {
  const session = await requireStaffRole(["admin"]);
  const userId = String(formData.get("userId") ?? "");
  const role = String(formData.get("role") ?? "") as StaffRole;
  const validRoles: StaffRole[] = [
    "admin",
    "content_editor",
    "registration_manager",
    "payment_manager",
    "checkin_staff",
  ];
  if (!userId || !validRoles.includes(role)) return;

  const admin = createSupabaseAdminClient();
  if (!admin) return;

  await admin.from("user_roles").delete().eq("user_id", userId);
  await admin.from("user_roles").insert({ user_id: userId, role });

  await writeAuditLog({
    actorId: session.userId,
    action: "assign_user_role",
    entityType: "user_roles",
    entityId: userId,
    newData: { role },
  });

  revalidatePath("/admin/users");
}

export async function updatePaymentConfigAction(formData: FormData) {
  const session = await requireStaffRole(["admin"]);
  const admin = createSupabaseAdminClient();
  if (!admin) return;

  const { data: current } = await admin
    .from("event_settings")
    .select("id")
    .limit(1)
    .single();
  if (!current) return;

  const bankId = String(formData.get("bankId") ?? "MB").trim();
  const bankName = String(formData.get("bankName") ?? "MB Bank").trim();
  const accountNumber = String(formData.get("accountNumber") ?? "").trim();
  const accountName = String(formData.get("accountName") ?? "").trim();
  const maxCapRaw = Number(formData.get("buffetMaxCapacity") ?? 0);

  if (!accountNumber || !accountName) return;

  const paymentConfig = {
    mode: "manual_bank",
    is_configured: true,
    bank_id: bankId,
    bank_name: bankName,
    account_number: accountNumber,
    account_name: accountName,
    buffet_max_capacity: maxCapRaw > 0 ? maxCapRaw : null,
  };

  await admin
    .from("event_settings")
    .update({ payment_config: paymentConfig })
    .eq("id", current.id);

  await writeAuditLog({
    actorId: session.userId,
    action: "update_payment_config",
    entityType: "event_settings",
    entityId: current.id,
    newData: paymentConfig,
  });

  revalidatePath("/admin/settings");
  revalidatePath("/register/buffet");
}
