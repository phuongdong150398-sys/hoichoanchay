import { NextRequest, NextResponse } from "next/server";
import { createSupabaseAdminClient } from "@/lib/supabase/server";
import {
  normalizePaymentConfig,
  normalizePhone,
} from "@/lib/payments/vietqr";

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code")?.trim().toUpperCase();
  const phone = request.nextUrl.searchParams.get("phone")?.trim();

  if (!code || !phone) {
    return NextResponse.json(
      { error: "Vui lòng nhập đầy đủ mã đơn hàng và số điện thoại." },
      { status: 400 }
    );
  }

  const admin = createSupabaseAdminClient();
  if (!admin) {
    return NextResponse.json(
      { error: "Hệ thống cơ sở dữ liệu chưa sẵn sàng." },
      { status: 503 }
    );
  }

  const { data: order } = await admin
    .from("buffet_orders")
    .select(
      "id, order_code, customer_name, customer_phone, total_amount_vnd, status, payment_method, created_at"
    )
    .eq("order_code", code)
    .single();

  if (!order || normalizePhone(order.customer_phone) !== normalizePhone(phone)) {
    return NextResponse.json(
      {
        error:
          "Không tìm thấy đơn đặt vé khớp với mã đơn và số điện thoại đã nhập.",
      },
      { status: 404 }
    );
  }

  const [{ data: items }, { data: settings }] = await Promise.all([
    admin
      .from("buffet_order_items")
      .select("quantity, unit_price_vnd, subtotal_vnd, buffet_ticket_types(name)")
      .eq("order_id", order.id),
    admin.from("event_settings").select("payment_config").limit(1).single(),
  ]);

  let tickets: Array<{
    id: string;
    ticket_code: string;
    qr_token: string;
    holder_name: string;
    status: string;
    issued_at: string | null;
  }> = [];

  if (order.status === "paid") {
    const { data: ticketRows } = await admin
      .from("buffet_tickets")
      .select("id, ticket_code, qr_token, holder_name, status, issued_at")
      .eq("order_id", order.id)
      .order("created_at");
    tickets = ticketRows ?? [];
  }

  const paymentConfig = normalizePaymentConfig(
    settings?.payment_config as Record<string, unknown> | undefined
  );

  return NextResponse.json({
    ok: true,
    order: {
      orderCode: order.order_code,
      customerName: order.customer_name,
      totalAmountVnd: order.total_amount_vnd,
      status: order.status,
      createdAt: order.created_at,
    },
    items: (items ?? []).map((it) => {
      const rel = it.buffet_ticket_types as unknown as { name?: string } | null;
      return {
        name: rel?.name ?? "Vé Buffet",
        quantity: it.quantity,
        unitPriceVnd: it.unit_price_vnd,
        subtotalVnd: it.subtotal_vnd,
      };
    }),
    paymentConfig: {
      bankId: paymentConfig.bank_id,
      bankName: paymentConfig.bank_name,
      accountNumber: paymentConfig.account_number,
      accountName: paymentConfig.account_name,
    },
    tickets,
  });
}
