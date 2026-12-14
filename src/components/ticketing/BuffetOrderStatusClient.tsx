"use client";

import { useCallback, useEffect, useState } from "react";
import {
  CheckCircle2,
  Clock,
  Copy,
  Download,
  Printer,
  RefreshCw,
  AlertCircle,
} from "lucide-react";
import { buildVietQrUrl } from "@/lib/payments/vietqr";
import { QRDisplay } from "@/components/ticketing/QRDisplay";
import { generateQrDataUrl } from "@/lib/qr/generate";
import { SITE_CONFIG } from "@/config/site";

export interface OrderStatusPayload {
  order: {
    orderCode: string;
    customerName: string;
    totalAmountVnd: number;
    status: string;
    createdAt: string;
  };
  items: Array<{
    name: string;
    quantity: number;
    unitPriceVnd: number;
    subtotalVnd: number;
  }>;
  paymentConfig: {
    bankId: string;
    bankName: string;
    accountNumber: string;
    accountName: string;
  };
  tickets: Array<{
    id: string;
    ticket_code: string;
    qr_token: string;
    holder_name: string;
    status: string;
    issued_at: string | null;
  }>;
}

export function BuffetOrderStatusClient({
  orderCode,
  phone,
  initialData,
}: {
  orderCode: string;
  phone: string;
  initialData: OrderStatusPayload;
}) {
  const [data, setData] = useState<OrderStatusPayload>(initialData);
  const [refreshing, setRefreshing] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const fetchLatest = useCallback(async () => {
    setRefreshing(true);
    try {
      const res = await fetch(
        `/api/buffet/order-status?code=${encodeURIComponent(
          orderCode
        )}&phone=${encodeURIComponent(phone)}`,
        { cache: "no-store" }
      );
      if (res.ok) {
        const json = (await res.json()) as OrderStatusPayload & { ok?: boolean };
        if (json.order) {
          setData(json);
        }
      }
    } finally {
      setRefreshing(false);
    }
  }, [orderCode, phone]);

  useEffect(() => {
    if (data.order.status !== "pending_payment") return;
    const id = setInterval(() => {
      void fetchLatest();
    }, 10_000);
    return () => clearInterval(id);
  }, [data.order.status, fetchLatest]);

  const copyText = async (key: string, value: string) => {
    await navigator.clipboard.writeText(value);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const downloadTicketPng = async (qrToken: string, ticketCode: string) => {
    const url = await generateQrDataUrl(qrToken);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${ticketCode}.png`;
    a.click();
  };

  const vietQrUrl = buildVietQrUrl({
    bankId: data.paymentConfig.bankId,
    accountNumber: data.paymentConfig.accountNumber,
    accountName: data.paymentConfig.accountName,
    amountVnd: data.order.totalAmountVnd,
    addInfo: data.order.orderCode,
  });

  if (data.order.status === "paid") {
    return (
      <div className="space-y-6">
        <div className="border border-green-600 bg-green-50 p-6 text-green-950">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-green-700" />
            <div>
              <h2 className="font-serif text-2xl font-semibold">
                Thanh toán đã xác nhận — Vé điện tử đã sẵn sàng!
              </h2>
              <p className="mt-1 text-sm">
                Đơn hàng <strong>{data.order.orderCode}</strong> •{" "}
                {data.order.customerName} • Tổng:{" "}
                <strong>
                  {data.order.totalAmountVnd.toLocaleString("vi-VN")} VNĐ
                </strong>
              </p>
            </div>
          </div>
        </div>

        <div className="flex justify-end print:hidden">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex cursor-pointer items-center gap-2 bg-forest px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white"
          >
            <Printer className="h-4 w-4" />
            In toàn bộ vé
          </button>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {data.tickets.map((ticket, index) => (
            <div
              key={ticket.id}
              className="border-2 border-gold bg-white p-6 text-ink shadow-sm"
            >
              <div className="flex items-center justify-between border-b border-forest/15 pb-3">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-forest">
                    {SITE_CONFIG.brand} • VÉ SỐ {index + 1}
                  </p>
                  <h3 className="font-serif text-lg font-semibold">
                    Buffet Thuần chay 40 món
                  </h3>
                </div>
                <span className="border border-forest/20 bg-ivory px-2.5 py-1 text-[11px] font-semibold uppercase text-forest">
                  {ticket.status}
                </span>
              </div>

              <div className="my-5 flex justify-center">
                <QRDisplay
                  qrToken={ticket.qr_token}
                  ticketCode={ticket.ticket_code}
                />
              </div>

              <dl className="space-y-1.5 border-t border-forest/10 pt-3 text-xs">
                <div className="flex justify-between">
                  <dt className="text-muted">Chủ vé:</dt>
                  <dd className="font-semibold">{ticket.holder_name}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted">Thời gian:</dt>
                  <dd>16h00 – 20h00 | 02/01/2027</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted">Địa điểm:</dt>
                  <dd>{SITE_CONFIG.venue.name}</dd>
                </div>
              </dl>

              <div className="mt-4 flex justify-center print:hidden">
                <button
                  type="button"
                  onClick={() =>
                    void downloadTicketPng(ticket.qr_token, ticket.ticket_code)
                  }
                  className="inline-flex cursor-pointer items-center gap-1.5 border border-forest/30 px-4 py-2 text-xs font-semibold text-forest hover:bg-ivory"
                >
                  <Download className="h-3.5 w-3.5" />
                  Tải ảnh QR (.png)
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (
    data.order.status === "cancelled" ||
    data.order.status === "refunded"
  ) {
    return (
      <div className="border border-red-300 bg-red-50 p-6 text-red-900">
        <div className="flex items-start gap-3">
          <AlertCircle className="mt-0.5 h-6 w-6 shrink-0" />
          <div>
            <h2 className="font-serif text-2xl font-semibold">
              Đơn hàng {data.order.orderCode} đã {data.order.status === "refunded" ? "hoàn tiền" : "bị hủy"}
            </h2>
            <p className="mt-1 text-sm">
              Vui lòng liên hệ Ban Tổ chức ({SITE_CONFIG.contact.hotlines.join(" – ")}) nếu cần hỗ trợ.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Pending Payment -> Show Dynamic VietQR
  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="space-y-5 border border-forest/15 bg-white p-6 sm:p-8 lg:col-span-6">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-dark">
          <Clock className="h-4 w-4" />
          <span>Chờ chuyển khoản & đối soát</span>
        </div>

        <h2 className="font-serif text-2xl font-semibold text-ink">
          Quét mã VietQR để thanh toán
        </h2>
        <p className="text-sm text-muted">
          Mở ứng dụng ngân hàng trên điện thoại và quét mã bên cạnh — hệ thống
          đã điền sẵn số tiền và nội dung chuyển khoản{" "}
          <strong>{data.order.orderCode}</strong>.
        </p>

        <div className="space-y-3 border-t border-forest/10 pt-4 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-muted">Ngân hàng:</span>
            <span className="font-semibold text-ink">
              {data.paymentConfig.bankName}
            </span>
          </div>

          <div className="flex items-center justify-between gap-2">
            <span className="text-muted">Số tài khoản:</span>
            <div className="flex items-center gap-2">
              <span className="font-mono font-bold text-forest">
                {data.paymentConfig.accountNumber}
              </span>
              <button
                type="button"
                onClick={() =>
                  void copyText("stk", data.paymentConfig.accountNumber)
                }
                className="inline-flex cursor-pointer items-center gap-1 border border-forest/20 px-2 py-0.5 text-xs hover:bg-ivory"
              >
                <Copy className="h-3 w-3" />
                {copiedKey === "stk" ? "Đã copy" : "Copy"}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-muted">Chủ tài khoản:</span>
            <span className="font-semibold text-ink">
              {data.paymentConfig.accountName}
            </span>
          </div>

          <div className="flex items-center justify-between gap-2">
            <span className="text-muted">Số tiền:</span>
            <div className="flex items-center gap-2">
              <span className="font-serif text-xl font-semibold text-forest">
                {data.order.totalAmountVnd.toLocaleString("vi-VN")} VNĐ
              </span>
              <button
                type="button"
                onClick={() =>
                  void copyText("amt", String(data.order.totalAmountVnd))
                }
                className="inline-flex cursor-pointer items-center gap-1 border border-forest/20 px-2 py-0.5 text-xs hover:bg-ivory"
              >
                <Copy className="h-3 w-3" />
                {copiedKey === "amt" ? "Đã copy" : "Copy"}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2">
            <span className="text-muted">Nội dung CK:</span>
            <div className="flex items-center gap-2">
              <span className="font-mono font-bold text-terracotta">
                {data.order.orderCode}
              </span>
              <button
                type="button"
                onClick={() => void copyText("code", data.order.orderCode)}
                className="inline-flex cursor-pointer items-center gap-1 border border-forest/20 px-2 py-0.5 text-xs hover:bg-ivory"
              >
                <Copy className="h-3 w-3" />
                {copiedKey === "code" ? "Đã copy" : "Copy"}
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-forest/10 pt-4">
          <button
            type="button"
            onClick={() => void fetchLatest()}
            disabled={refreshing}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 bg-forest px-5 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-forest-dark disabled:opacity-50"
          >
            <RefreshCw
              className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`}
            />
            {refreshing
              ? "Đang kiểm tra trạng thái..."
              : "Tôi đã chuyển khoản — Kiểm tra trạng thái"}
          </button>
          <p className="mt-2 text-center text-xs text-muted">
            Trang tự động cập nhật sau khi Ban Tổ chức xác nhận giao dịch.
          </p>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center border border-forest/15 bg-white p-6 lg:col-span-6">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={vietQrUrl}
          alt={`Mã VietQR thanh toán đơn ${data.order.orderCode}`}
          className="max-h-[420px] w-auto border border-forest/10"
        />
        <p className="mt-3 text-xs text-muted">
          Mã đơn: <strong className="font-mono">{data.order.orderCode}</strong>{" "}
          • {data.order.customerName}
        </p>
      </div>
    </div>
  );
}
