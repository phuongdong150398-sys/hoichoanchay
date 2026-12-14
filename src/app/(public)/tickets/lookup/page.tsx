"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import {
  BuffetOrderStatusClient,
  type OrderStatusPayload,
} from "@/components/ticketing/BuffetOrderStatusClient";

export default function TicketLookupPage() {
  const [code, setCode] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<OrderStatusPayload | null>(null);

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setResult(null);
    setLoading(true);
    try {
      const res = await fetch(
        `/api/buffet/order-status?code=${encodeURIComponent(
          code.trim()
        )}&phone=${encodeURIComponent(phone.trim())}`
      );
      const json = (await res.json()) as OrderStatusPayload & { error?: string };
      if (!res.ok) {
        setError(json.error ?? "Không tìm thấy thông tin vé.");
        return;
      }
      setResult(json);
    } catch {
      setError("Lỗi kết nối máy chủ.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <PageHeader
        eyebrow="Tự phục vụ Vé điện tử"
        title="Tra cứu Đơn hàng & Vé QR Buffet"
        description="Nhập mã đơn hàng (VD: VFF27-XXXXXX) và số điện thoại đã dùng khi đặt vé để thanh toán lại hoặc tải vé điện tử QR."
      />

      <section className="bg-ivory py-14 sm:py-20">
        <div className="mx-auto max-w-5xl space-y-8 px-4 sm:px-6 lg:px-8">
          <form
            onSubmit={handleLookup}
            className="grid gap-4 border border-forest/15 bg-white p-6 sm:grid-cols-12"
          >
            <div className="sm:col-span-5">
              <label className="block text-xs font-semibold uppercase">
                Mã đơn hàng *
              </label>
              <input
                type="text"
                required
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="VD: VFF27-A1B2C3"
                className="mt-1.5 w-full border border-forest/20 px-3.5 py-2.5 font-mono text-sm uppercase"
              />
            </div>
            <div className="sm:col-span-5">
              <label className="block text-xs font-semibold uppercase">
                Số điện thoại đặt vé *
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="0989 631 186"
                className="mt-1.5 w-full border border-forest/20 px-3.5 py-2.5 text-sm"
              />
            </div>
            <div className="flex items-end sm:col-span-2">
              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 bg-forest px-4 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-forest-dark disabled:opacity-50"
              >
                <Search className="h-4 w-4" />
                {loading ? "Đang tìm..." : "Tra cứu"}
              </button>
            </div>
          </form>

          {error && (
            <div className="border border-red-300 bg-red-50 p-4 text-sm text-red-800">
              {error}
            </div>
          )}

          {result && (
            <BuffetOrderStatusClient
              orderCode={result.order.orderCode}
              phone={phone}
              initialData={result}
            />
          )}
        </div>
      </section>
    </>
  );
}
