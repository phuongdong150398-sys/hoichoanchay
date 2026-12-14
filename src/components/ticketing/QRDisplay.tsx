"use client";

import { useEffect, useState } from "react";
import { generateQrDataUrl } from "@/lib/qr/generate";

export function QRDisplay({
  qrToken,
  ticketCode,
}: {
  qrToken: string;
  ticketCode: string;
}) {
  const [dataUrl, setDataUrl] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    generateQrDataUrl(qrToken)
      .then((url) => {
        if (active) setDataUrl(url);
      })
      .catch(() => {
        if (active) setDataUrl(null);
      });
    return () => {
      active = false;
    };
  }, [qrToken]);

  return (
    <div className="inline-flex flex-col items-center border border-forest/20 bg-white p-4">
      {dataUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={dataUrl}
          alt={`Mã QR vé ${ticketCode}`}
          width={180}
          height={180}
          className="h-44 w-44"
        />
      ) : (
        <div className="flex h-44 w-44 items-center justify-center bg-ivory text-xs text-muted">
          Đang tạo mã QR...
        </div>
      )}
      <span className="mt-2 font-mono text-xs font-semibold text-forest">
        {ticketCode}
      </span>
    </div>
  );
}
