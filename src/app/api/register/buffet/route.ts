import { NextRequest, NextResponse } from "next/server";
import { randomBytes } from "crypto";
import { buffetOrderSchema } from "@/lib/validation/registrations";
import { createSupabaseAdminClient } from "@/lib/supabase/server";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { normalizePaymentConfig } from "@/lib/payments/vietqr";

function generateOrderCode(): string {
  return `VFF27-${randomBytes(3).toString("hex").toUpperCase()}`;
}

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
      "unknown";
    const rate = checkRateLimit(`buffet:${ip}`, 8, 60_000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Bạn gửi yêu cầu quá nhanh. Vui lòng thử lại sau." },
        { status: 429 }
      );
    }

    const body: unknown = await request.json();
    const parsed = buffetOrderSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Thông tin đặt vé không hợp lệ",
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const admin = createSupabaseAdminClient();
    if (!admin) {
      return NextResponse.json(
        {
          error:
            "Hệ thống cơ sở dữ liệu Supabase chưa được cấu hình. Chưa thể tạo đơn vé.",
        },
        { status: 503 }
      );
    }

    const { data: settings } = await admin
      .from("event_settings")
      .select("buffet_reg_open, show_buffet_prices, payment_config")
      .limit(1)
      .single();

    if (!settings?.buffet_reg_open || !settings?.show_buffet_prices) {
      return NextResponse.json(
        {
          error:
            "Cổng đặt vé Buffet chưa mở chính thức vì giá vé và phương thức thanh toán đang chờ Ban Tổ chức xác nhận.",
        },
        { status: 403 }
      );
    }

    const paymentConfig = normalizePaymentConfig(
      settings.payment_config as Record<string, unknown> | undefined
    );

    const requestedTotalQty =
      parsed.data.adultQuantity + parsed.data.childQuantity;

    // Enforce Buffet max capacity (counting pending_payment + paid orders)
    if (paymentConfig.buffet_max_capacity) {
      const { data: activeOrders } = await admin
        .from("buffet_orders")
        .select("id")
        .in("status", ["pending_payment", "paid"]);

      const activeIds = (activeOrders ?? []).map((o) => o.id);
      let reservedCount = 0;
      if (activeIds.length > 0) {
        const { data: activeItems } = await admin
          .from("buffet_order_items")
          .select("quantity")
          .in("order_id", activeIds);
        reservedCount = (activeItems ?? []).reduce(
          (sum, it) => sum + (it.quantity || 0),
          0
        );
      }

      const remaining = Math.max(
        0,
        paymentConfig.buffet_max_capacity - reservedCount
      );
      if (requestedTotalQty > remaining) {
        return NextResponse.json(
          {
            error:
              remaining === 0
                ? "Đại tiệc Buffet 40 món đã hết suất. Xin cảm ơn bạn đã quan tâm!"
                : `Số suất Buffet còn lại chỉ còn ${remaining} vé.`,
          },
          { status: 409 }
        );
      }
    }

    const { data: ticketTypes } = await admin
      .from("buffet_ticket_types")
      .select("id, code, price_vnd, is_active, is_price_confirmed")
      .eq("is_active", true)
      .eq("is_price_confirmed", true);

    const adultType = ticketTypes?.find((t) => t.code === "ADULT");
    const childType = ticketTypes?.find((t) => t.code === "CHILD");

    if (parsed.data.adultQuantity > 0 && !adultType) {
      return NextResponse.json(
        { error: "Loại vé người lớn chưa được kích hoạt." },
        { status: 400 }
      );
    }
    if (parsed.data.childQuantity > 0 && !childType) {
      return NextResponse.json(
        { error: "Loại vé trẻ em chưa được kích hoạt." },
        { status: 400 }
      );
    }

    // Server-side authoritative calculation
    const adultSubtotal =
      parsed.data.adultQuantity > 0 && adultType
        ? parsed.data.adultQuantity * adultType.price_vnd
        : 0;
    const childSubtotal =
      parsed.data.childQuantity > 0 && childType
        ? parsed.data.childQuantity * childType.price_vnd
        : 0;
    const totalAmountVnd = adultSubtotal + childSubtotal;

    const orderCode = generateOrderCode();

    const { data: order, error: orderError } = await admin
      .from("buffet_orders")
      .insert({
        order_code: orderCode,
        customer_name: parsed.data.fullName,
        customer_phone: parsed.data.phone,
        customer_email: parsed.data.email || null,
        total_amount_vnd: totalAmountVnd,
        status: "pending_payment",
        payment_method: "manual_bank",
        notes: parsed.data.notes ?? "",
        privacy_consent: parsed.data.privacyConsent,
      })
      .select("id, order_code, total_amount_vnd, status")
      .single();

    if (orderError || !order) {
      return NextResponse.json(
        { error: "Không thể khởi tạo đơn đặt vé." },
        { status: 500 }
      );
    }

    const items: Array<{
      order_id: string;
      ticket_type_id: string;
      quantity: number;
      unit_price_vnd: number;
      subtotal_vnd: number;
    }> = [];

    if (parsed.data.adultQuantity > 0 && adultType) {
      items.push({
        order_id: order.id,
        ticket_type_id: adultType.id,
        quantity: parsed.data.adultQuantity,
        unit_price_vnd: adultType.price_vnd,
        subtotal_vnd: adultSubtotal,
      });
    }
    if (parsed.data.childQuantity > 0 && childType) {
      items.push({
        order_id: order.id,
        ticket_type_id: childType.id,
        quantity: parsed.data.childQuantity,
        unit_price_vnd: childType.price_vnd,
        subtotal_vnd: childSubtotal,
      });
    }

    await admin.from("buffet_order_items").insert(items);

    return NextResponse.json(
      {
        ok: true,
        orderCode: order.order_code,
        customerPhone: parsed.data.phone,
        totalAmountVnd: order.total_amount_vnd,
        status: order.status,
        message:
          "Đơn đặt vé đang chờ thanh toán VietQR. Vé điện tử QR sẽ được cấp ngay sau khi đối soát.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Yêu cầu không hợp lệ." },
      { status: 400 }
    );
  }
}
