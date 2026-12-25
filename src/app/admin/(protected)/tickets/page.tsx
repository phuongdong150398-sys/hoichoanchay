import { revalidatePath } from "next/cache";
import { requireStaffRole } from "@/lib/permissions/rbac";
import {
  createSupabaseAdminClient,
  createSupabaseServerClient,
} from "@/lib/supabase/server";
import {
  TicketManagementClient,
  type EventTicketRow,
} from "@/components/ticketing/TicketManagementClient";
import { issueManualTicketAction } from "@/features/admin/cms-actions";
import { writeAuditLog } from "@/lib/audit/log";

async function updateTicketStatusAction(formData: FormData) {
  "use server";
  const session = await requireStaffRole([
    "admin",
    "registration_manager",
    "payment_manager",
  ]);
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
    <div className="space-y-8">
      <div>
        <h1 className="font-serif text-3xl font-semibold">
          Quản lý Vé điện tử QR
        </h1>
        <p className="mt-1 text-sm text-muted">
          Cấp vé thủ công, xem trước, tải PNG, in vé, thu hồi hoặc cấp lại vé
          QR (mã QR chỉ chứa token bảo mật, không nhúng thông tin cá nhân).
        </p>
      </div>

      {/* Issue Manual Ticket Form */}
      <form
        action={issueManualTicketAction}
        className="grid gap-4 border border-forest/20 bg-white p-6 text-ink sm:grid-cols-12"
      >
        <div className="sm:col-span-4">
          <label className="block text-xs font-semibold uppercase">
            Họ tên khách *
          </label>
          <input
            name="holderName"
            required
            placeholder="Nguyễn Văn A"
            className="mt-1 w-full border border-forest/20 px-3 py-2 text-sm"
          />
        </div>
        <div className="sm:col-span-3">
          <label className="block text-xs font-semibold uppercase">
            Số điện thoại *
          </label>
          <input
            name="phone"
            required
            placeholder="0989 631 186"
            className="mt-1 w-full border border-forest/20 px-3 py-2 text-sm"
          />
        </div>
        <div className="sm:col-span-3">
          <label className="block text-xs font-semibold uppercase">
            Loại vé
          </label>
          <input
            name="ticketTypeLabel"
            defaultValue="Vé Buffet Người lớn (129k)"
            className="mt-1 w-full border border-forest/20 px-3 py-2 text-sm"
          />
        </div>
        <div className="flex items-end sm:col-span-2">
          <button
            type="submit"
            className="w-full cursor-pointer bg-forest px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-forest-dark"
          >
            + Cấp vé QR
          </button>
        </div>
      </form>

      <TicketManagementClient
        tickets={tickets}
        onStatusChange={updateTicketStatusAction}
      />
    </div>
  );
}
