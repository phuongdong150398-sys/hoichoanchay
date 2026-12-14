"use client";

import { useEffect, useRef, useState } from "react";
import { QrCode, Search, CheckCircle2, AlertTriangle, XCircle } from "lucide-react";

interface CheckinResponse {
  ok: boolean;
  result: string;
  message: string;
  ticket_code?: string;
  holder_name?: string;
  checked_in_at?: string;
}

export function QRCheckinClient() {
  const [manualCode, setManualCode] = useState("");
  const [scanning, setScanning] = useState(false);
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<CheckinResponse | null>(null);
  const scannerRef = useRef<{ stop: () => Promise<void> } | null>(null);

  const verifyCode = async (input: string, mode: "qr" | "manual") => {
    setLoading(true);
    try {
      const res = await fetch("/api/checkin/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ input, mode }),
      });
      const json = (await res.json()) as CheckinResponse;
      setResponse(json);
    } catch {
      setResponse({
        ok: false,
        result: "network_error",
        message: "Lỗi kết nối mạng khi kiểm tra vé.",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!scanning) return;

    let cancelled = false;
    import("html5-qrcode").then(({ Html5Qrcode }) => {
      if (cancelled) return;
      const qr = new Html5Qrcode("qr-reader-container");
      scannerRef.current = qr;
      qr.start(
        { facingMode: "environment" },
        { fps: 10, qrbox: { width: 240, height: 240 } },
        (decodedText) => {
          void qr.stop().then(() => {
            setScanning(false);
            void verifyCode(decodedText, "qr");
          });
        },
        () => {
          // Ignore per-frame decode misses
        }
      ).catch(() => {
        setScanning(false);
        setResponse({
          ok: false,
          result: "camera_error",
          message:
            "Không thể truy cập camera. Vui lòng cấp quyền camera hoặc nhập mã thủ công.",
        });
      });
    });

    return () => {
      cancelled = true;
      if (scannerRef.current) {
        void scannerRef.current.stop().catch(() => {});
      }
    };
  }, [scanning]);

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="border border-forest/15 bg-white p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-xl font-semibold text-ink">
              Quét Camera QR
            </h2>
            <button
              type="button"
              onClick={() => setScanning((prev) => !prev)}
              className="inline-flex items-center gap-2 bg-forest px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white hover:bg-forest-dark"
            >
              <QrCode className="h-4 w-4" />
              {scanning ? "Tắt Camera" : "Bật Camera Quét QR"}
            </button>
          </div>

          <div
            id="qr-reader-container"
            className="mt-4 flex min-h-[260px] items-center justify-center border border-dashed border-forest/25 bg-ivory/60 text-xs text-muted"
          >
            {!scanning && "Nhấn 'Bật Camera Quét QR' để bắt đầu quét vé"}
          </div>
        </div>

        <div className="border border-forest/15 bg-white p-6">
          <h2 className="font-serif text-xl font-semibold text-ink">
            Tra cứu & Check-in Thủ công
          </h2>
          <p className="mt-1 text-xs text-muted">
            Nhập mã vé (VD: VFF-T-XXXX) trong trường hợp camera khó đọc.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (manualCode.trim()) {
                void verifyCode(manualCode.trim(), "manual");
              }
            }}
            className="mt-4 flex gap-2"
          >
            <input
              type="text"
              value={manualCode}
              onChange={(e) => setManualCode(e.target.value)}
              placeholder="Nhập mã vé..."
              className="flex-1 border border-forest/20 px-4 py-3 font-mono text-sm uppercase focus:border-forest focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 bg-forest px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-forest-dark disabled:opacity-50"
            >
              <Search className="h-4 w-4" />
              Kiểm tra
            </button>
          </form>

          {response && (
            <div
              role="status"
              aria-live="polite"
              className={`mt-6 border p-5 ${
                response.ok
                  ? "border-green-600 bg-green-50 text-green-950"
                  : response.result === "duplicate"
                  ? "border-amber-500 bg-amber-50 text-amber-950"
                  : "border-red-600 bg-red-50 text-red-950"
              }`}
            >
              <div className="flex items-start gap-3">
                {response.ok ? (
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-green-700" />
                ) : response.result === "duplicate" ? (
                  <AlertTriangle className="mt-0.5 h-6 w-6 shrink-0 text-amber-700" />
                ) : (
                  <XCircle className="mt-0.5 h-6 w-6 shrink-0 text-red-700" />
                )}
                <div>
                  <p className="font-serif text-lg font-semibold">
                    {response.message}
                  </p>
                  {response.holder_name && (
                    <p className="mt-1 text-sm">
                      Khách hàng: <strong>{response.holder_name}</strong>
                    </p>
                  )}
                  {response.ticket_code && (
                    <p className="font-mono text-xs">
                      Mã vé: {response.ticket_code}
                    </p>
                  )}
                  {response.checked_in_at && (
                    <p className="mt-1 text-xs">
                      Đã quét lúc:{" "}
                      {new Date(response.checked_in_at).toLocaleString("vi-VN", {
                        timeZone: "Asia/Ho_Chi_Minh",
                      })}
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
