import { NextRequest, NextResponse } from "next/server";
import { ManualBankPaymentProvider } from "@/lib/payments/provider";

/**
 * Pluggable Payment Gateway Webhook Endpoint.
 * Rejects unverified payloads until an official gateway adapter & secret are configured.
 */
export async function POST(request: NextRequest) {
  const provider = new ManualBankPaymentProvider();
  const rawBody = await request.text();
  const signature = request.headers.get("x-payment-signature");

  if (!provider.verifyCallbackSignature(rawBody, signature)) {
    return NextResponse.json(
      {
        error:
          "Cổng thanh toán tự động chưa được kích hoạt hoặc chữ ký callback không hợp lệ.",
      },
      { status: 401 }
    );
  }

  return NextResponse.json({ ok: true });
}
