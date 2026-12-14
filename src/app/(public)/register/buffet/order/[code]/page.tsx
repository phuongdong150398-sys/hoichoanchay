import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { createSupabaseAdminClient } from "@/lib/supabase/server";
import {
  normalizePaymentConfig,
  normalizePhone,
} from "@/lib/payments/vietqr";
import {
  BuffetOrderStatusClient,
  type OrderStatusPayload,
} from "@/components/ticketing/BuffetOrderStatusClient";

export const dynamic = "force-dynamic";

export default async function BuffetOrderDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ code: string }>;
  searchParams: Promise<{ phone?: string }>;
}) {
  const { code } = await params;
  const { phone = "" } = await searchParams;
  const normalizedCode = decodeURIComponent(code).trim().toUpperCase();

  const admin = createSupabaseAdminClient();
  let payload: OrderStatusPayload | null = null;

  if (admin && phone) {
    const { data: order } = await admin
      .from("buffet_orders")
      .select(
        "id, order_code, customer_name, customer_phone, total_amount_vnd, status, created_at"
      )
      .eq("order_code", normalizedCode)
      .single();

    if (
      order &&
      normalizePhone(order.customer_phone) === normalizePhone(phone)
    ) {
      const [{ data: items }, { data: settings }] = await Promise.all([
        admin
          .from("buffet_order_items")
          .select(
            "quantity, unit_price_vnd, subtotal_vnd, buffet_ticket_types(name)"
          )
          .eq("order_id", order.id),
        admin.from("event_settings").select("payment_config").limit(1).single(),
      ]);

      let tickets: OrderStatusPayload["tickets"] = [];
      if (order.status === "paid") {
        const { data: tRows } = await admin
          .from("buffet_tickets")
          .select("id, ticket_code, qr_token, holder_name, status, issued_at")
          .eq("order_id", order.id)
          .order("created_at");
        tickets = tRows ?? [];
      }

      const payCfg = normalizePaymentConfig(
        settings?.payment_config as Record<string, unknown> | undefined
      );

      payload = {
        order: {
          orderCode: order.order_code,
          customerName: order.customer_name,
          totalAmountVnd: order.total_amount_vnd,
          status: order.status,
          createdAt: order.created_at,
        },
        items: (items ?? []).map((it) => {
          const rel = it.buffet_ticket_types as unknown as {
            name?: string;
          } | null;
          return {
            name: rel?.name ?? "Vé Buffet",
            quantity: it.quantity,
            unitPriceVnd: it.unit_price_vnd,
            subtotalVnd: it.subtotal_vnd,
          };
        }),
        paymentConfig: {
          bankId: payCfg.bank_id,
          bankName: payCfg.bank_name,
          accountNumber: payCfg.account_number,
          accountName: payCfg.account_name,
        },
        tickets,
      };
    }
  }

  return (
    <>
      <PageHeader
        eyebrow="Thanh toán & Vé điện tử Buffet"
        title={`Đơn hàng ${normalizedCode}`}
        description="Quét mã VietQR để hoàn tất thanh toán hoặc tải vé QR sau khi được xác nhận."
      />

      <section className="bg-ivory py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/register/buffet"
            className="mb-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-forest hover:underline print:hidden"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Quay lại đặt vé Buffet
          </Link>

          {!payload ? (
            <div className="border border-forest/15 bg-white p-8 text-sm">
              <p className="font-semibold text-ink">
                Cần xác minh số điện thoại để xem đơn hàng {normalizedCode}.
              </p>
              <Link
                href={`/tickets/lookup?code=${encodeURIComponent(normalizedCode)}`}
                className="mt-4 inline-block bg-forest px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white"
              >
                Mở trang Tra cứu vé →
              </Link>
            </div>
          ) : (
            <BuffetOrderStatusClient
              orderCode={normalizedCode}
              phone={phone}
              initialData={payload}
            />
          )}
        </div>
      </section>
    </>
  );
}
