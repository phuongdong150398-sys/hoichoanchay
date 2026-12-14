import { randomBytes } from "crypto";
import { createSupabaseAdminClient } from "@/lib/supabase/server";
import { signTicketToken } from "@/lib/qr/token";
import { writeAuditLog } from "@/lib/audit/log";

export interface PaymentVerificationInput {
  orderId: string;
  provider: "manual_bank" | "gateway";
  providerTxId: string;
  amountVnd: number;
  verifiedByStaffId: string | null;
  rawPayload?: Record<string, unknown>;
}

export interface PaymentProvider {
  readonly name: string;
  verifyCallbackSignature(
    rawBody: string,
    signatureHeader: string | null
  ): boolean;
}

export class ManualBankPaymentProvider implements PaymentProvider {
  readonly name = "manual_bank";

  verifyCallbackSignature(
    _rawBody: string,
    _signatureHeader: string | null
  ): boolean {
    // Manual bank transfers are verified exclusively by an authenticated payment_manager/admin.
    return false;
  }
}

function generateTicketCode(): string {
  return `VFF-T-${randomBytes(4).toString("hex").toUpperCase()}`;
}

export async function verifyOrderPaymentAndIssueTickets(
  input: PaymentVerificationInput
): Promise<{
  ok: boolean;
  error?: string;
  issuedCount?: number;
}> {
  const admin = createSupabaseAdminClient();
  if (!admin) {
    return { ok: false, error: "Supabase chưa được cấu hình." };
  }

  // 1. Replay / duplicate transaction protection
  const { data: existingTx } = await admin
    .from("payment_transactions")
    .select("id")
    .eq("provider_tx_id", input.providerTxId)
    .limit(1);

  if (existingTx && existingTx.length > 0) {
    return {
      ok: false,
      error: "Mã giao dịch thanh toán này đã được ghi nhận trước đó.",
    };
  }

  // 2. Fetch order & validate amount
  const { data: order, error: orderError } = await admin
    .from("buffet_orders")
    .select("id, order_code, customer_name, total_amount_vnd, status")
    .eq("id", input.orderId)
    .single();

  if (orderError || !order) {
    return { ok: false, error: "Không tìm thấy đơn đặt vé." };
  }

  if (order.status === "paid") {
    return { ok: false, error: "Đơn hàng này đã được xác nhận thanh toán." };
  }

  if (order.status !== "pending_payment") {
    return {
      ok: false,
      error: `Không thể xác nhận thanh toán cho đơn ở trạng thái: ${order.status}`,
    };
  }

  if (input.amountVnd < order.total_amount_vnd) {
    return {
      ok: false,
      error: "Số tiền xác nhận nhỏ hơn tổng giá trị đơn hàng.",
    };
  }

  // 3. Record verified payment transaction
  const { error: txError } = await admin.from("payment_transactions").insert({
    order_id: order.id,
    provider: input.provider,
    provider_tx_id: input.providerTxId,
    amount_vnd: input.amountVnd,
    status: "verified",
    verified_by: input.verifiedByStaffId,
    verified_at: new Date().toISOString(),
    raw_payload: input.rawPayload ?? {},
  });

  if (txError) {
    return { ok: false, error: "Không thể ghi nhận giao dịch thanh toán." };
  }

  // 4. Mark order as paid
  await admin
    .from("buffet_orders")
    .update({ status: "paid" })
    .eq("id", order.id);

  // 5. Prevent duplicate ticket issuance
  const { data: existingTickets } = await admin
    .from("buffet_tickets")
    .select("id")
    .eq("order_id", order.id)
    .limit(1);

  if (existingTickets && existingTickets.length > 0) {
    return { ok: true, issuedCount: 0 };
  }

  // 6. Issue one unique QR ticket per ordered quantity
  const { data: items } = await admin
    .from("buffet_order_items")
    .select("ticket_type_id, quantity")
    .eq("order_id", order.id);

  const ticketsToInsert: Array<{
    order_id: string;
    ticket_type_id: string;
    ticket_code: string;
    qr_token: string;
    holder_name: string;
    status: string;
    issued_at: string;
  }> = [];

  const nowIso = new Date().toISOString();
  for (const item of items ?? []) {
    for (let i = 0; i < item.quantity; i += 1) {
      const ticketCode = generateTicketCode();
      ticketsToInsert.push({
        order_id: order.id,
        ticket_type_id: item.ticket_type_id,
        ticket_code: ticketCode,
        qr_token: signTicketToken(ticketCode),
        holder_name: order.customer_name,
        status: "issued",
        issued_at: nowIso,
      });
    }
  }

  if (ticketsToInsert.length > 0) {
    const { error: ticketErr } = await admin
      .from("buffet_tickets")
      .insert(ticketsToInsert);

    if (ticketErr) {
      return { ok: false, error: "Đã xác nhận tiền nhưng lỗi phát hành vé." };
    }
  }

  await writeAuditLog({
    actorId: input.verifiedByStaffId,
    action: "verify_payment_and_issue_tickets",
    entityType: "buffet_orders",
    entityId: order.id,
    oldData: { status: "pending_payment" },
    newData: {
      status: "paid",
      provider: input.provider,
      provider_tx_id: input.providerTxId,
      tickets_issued: ticketsToInsert.length,
    },
  });

  return { ok: true, issuedCount: ticketsToInsert.length };
}
