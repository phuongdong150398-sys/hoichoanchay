"use client";

import { useState } from "react";
import { Printer, Download, Ban, RefreshCw, Eye, X } from "lucide-react";
import { QRDisplay } from "@/components/ticketing/QRDisplay";
import { generateQrDataUrl } from "@/lib/qr/generate";
import { SITE_CONFIG } from "@/config/site";

export interface EventTicketRow {
  id: string;
  ticket_code: string;
  qr_token: string;
  ticket_type_label: string;
  holder_name: string;
  status: string;
  issued_at: string;
  used_at: string | null;
}

export function TicketManagementClient({
  tickets,
  onStatusChange,
}: {
  tickets: EventTicketRow[];
  onStatusChange: (fd: FormData) => Promise<void>;
}) {
  const [previewTicket, setPreviewTicket] = useState<EventTicketRow | null>(
    null
  );

  const downloadPng = async (ticket: EventTicketRow) => {
    const url = await generateQrDataUrl(ticket.qr_token);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${ticket.ticket_code}.png`;
    a.click();
  };

  return (
    <div className="space-y-4">
      <div className="overflow-x-auto border border-forest/15 bg-white text-ink">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-forest/15 bg-beige/50 text-xs uppercase tracking-wider text-muted">
            <tr>
              <th className="px-4 py-3">Mã vé</th>
              <th className="px-4 py-3">Khách tham dự</th>
              <th className="px-4 py-3">Loại vé</th>
              <th className="px-4 py-3">Trạng thái</th>
              <th className="px-4 py-3">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-forest/10">
            {tickets.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-muted">
                  Chưa có vé QR nào được phát hành.
                </td>
              </tr>
            ) : (
              tickets.map((t) => (
                <tr key={t.id}>
                  <td className="px-4 py-3 font-mono text-xs font-semibold text-forest">
                    {t.ticket_code}
                  </td>
                  <td className="px-4 py-3 font-medium">{t.holder_name}</td>
                  <td className="px-4 py-3 text-xs">{t.ticket_type_label}</td>
                  <td className="px-4 py-3 text-xs font-semibold uppercase">
                    {t.status}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setPreviewTicket(t)}
                        className="inline-flex cursor-pointer items-center gap-1 border border-forest/20 px-2.5 py-1 text-xs font-semibold text-forest hover:bg-ivory"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        Xem vé
                      </button>
                      <button
                        type="button"
                        onClick={() => void downloadPng(t)}
                        className="inline-flex cursor-pointer items-center gap-1 border border-forest/20 px-2.5 py-1 text-xs font-semibold hover:bg-ivory"
                      >
                        <Download className="h-3.5 w-3.5" />
                        PNG
                      </button>
                      {t.status === "issued" && (
                        <form action={onStatusChange}>
                          <input type="hidden" name="id" value={t.id} />
                          <input type="hidden" name="status" value="revoked" />
                          <button
                            type="submit"
                            className="inline-flex cursor-pointer items-center gap-1 border border-red-300 px-2.5 py-1 text-xs font-semibold text-red-700 hover:bg-red-50"
                          >
                            <Ban className="h-3.5 w-3.5" />
                            Thu hồi
                          </button>
                        </form>
                      )}
                      {t.status === "revoked" && (
                        <form action={onStatusChange}>
                          <input type="hidden" name="id" value={t.id} />
                          <input type="hidden" name="status" value="issued" />
                          <button
                            type="submit"
                            className="inline-flex cursor-pointer items-center gap-1 border border-forest/20 px-2.5 py-1 text-xs font-semibold text-forest"
                          >
                            <RefreshCw className="h-3.5 w-3.5" />
                            Cấp lại
                          </button>
                        </form>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Printable E-Ticket Preview Modal */}
      {previewTicket && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-md border-2 border-gold bg-ivory p-6 text-ink shadow-2xl">
            <div className="flex items-start justify-between border-b border-forest/15 pb-3">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-forest">
                  {SITE_CONFIG.brand}
                </p>
                <h2 className="font-serif text-xl font-semibold">
                  {SITE_CONFIG.eventName}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setPreviewTicket(null)}
                className="p-1"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="my-5 flex flex-col items-center">
              <QRDisplay
                qrToken={previewTicket.qr_token}
                ticketCode={previewTicket.ticket_code}
              />
            </div>

            <dl className="space-y-2 border-t border-forest/15 pt-4 text-xs">
              <div className="flex justify-between">
                <dt className="text-muted">Khách tham dự:</dt>
                <dd className="font-semibold">{previewTicket.holder_name}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Loại vé:</dt>
                <dd className="font-semibold">
                  {previewTicket.ticket_type_label}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Địa điểm:</dt>
                <dd className="text-right">{SITE_CONFIG.venue.name}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Hướng dẫn:</dt>
                <dd className="text-right">
                  Xuất trình mã QR tại cổng check-in
                </dd>
              </div>
            </dl>

            <div className="mt-5 flex justify-end gap-2 print:hidden">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex cursor-pointer items-center gap-1.5 bg-forest px-4 py-2 text-xs font-semibold text-white"
              >
                <Printer className="h-3.5 w-3.5" />
                In vé
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
