import { revalidatePath } from "next/cache";
import { requireStaffRole } from "@/lib/permissions/rbac";
import { createSupabaseAdminClient, createSupabaseServerClient } from "@/lib/supabase/server";
import {
  TicketManagementClient,
  type EventTicketRow,
} from "@/components/ticketing/TicketManagementClient";
import { writeAuditLog } from "@/lib/audit/log";

async function updateTicketStatusAction(formData: FormData) {
  "use server";
  const session = await requireStaffRole(["admin", "registration_manager", "payment_manager"]);
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "");
  if (!id || !["issued", "used", "revoked", "expired"].includes(status)) return;

  const admin = createSupabaseAdminClient();
  if (!admin) return;

  await admin.from("event_tickets").update({ status }).eq("id", id);
  await writeAuditLog({
    actorId: session.userId,
    action: "update_event_ticket_status",
    entityType: "event_tickets",
    entityId: id,
    newData: { status },
  });

  revalidatePath("/admin/tickets");
}

export default async function AdminTicketsPage() {
  await requireStaffRole([
    "admin",
    "registration_manager",
    "payment_manager",
    "checkin_staff",
  ]);
  const supabase = await createSupabaseServerClient();

  let tickets: EventTicketRow[] = [];
  if (supabase) {
    const { data } = await supabase
      .from("event_tickets")
      .select(
        "id, ticket_code, qr_token, ticket_type_label, holder_name, status, issued_at, used_at"
      )
      .order("issued_at", { ascending: false })
      .limit(100);
    tickets = data ?? [];
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-semibold">
          Quản lý Vé điện tử QR
        </h1>
        <p className="mt-1 text-sm text-muted">
          Xem trước, tải PNG, in vé, thu hồi hoặc cấp lại vé QR (mã QR chỉ chứa
          token bảo mật, không nhúng thông tin cá nhân nhạy cảm).
        </p>
      </div>

      <TicketManagementClient
        tickets={tickets}
        onStatusChange={updateTicketStatusAction}
      />
    </div>
  );
}
