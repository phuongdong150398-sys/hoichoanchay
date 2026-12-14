import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { requireStaffRole } from "@/lib/permissions/rbac";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import {
  softDeleteRegistrationAction,
  updateRegistrationStatusAction,
} from "@/features/admin/registration-actions";
import { QRDisplay } from "@/components/ticketing/QRDisplay";

export default async function AdminRegistrationDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireStaffRole(["admin", "registration_manager", "payment_manager"]);
  const { id } = await params;
  const supabase = await createSupabaseServerClient();

  if (!supabase) {
    return (
      <div className="border border-forest/15 bg-white p-6 text-sm text-muted">
        Chưa kết nối Supabase để xem chi tiết hồ sơ.
      </div>
    );
  }

  const { data: reg } = await supabase
    .from("registrations")
    .select("*")
    .eq("id", id)
    .single();

  if (!reg) notFound();

  const { data: tickets } = await supabase
    .from("event_tickets")
    .select("id, ticket_code, qr_token, status, issued_at")
    .eq("registration_id", id);

  return (
    <div className="space-y-6">
      <Link
        href="/admin/registrations"
        className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-forest hover:underline"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Quay lại danh sách
      </Link>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-6 border border-forest/15 bg-white p-6 text-ink lg:col-span-7">
          <div className="flex items-start justify-between">
            <div>
              <p className="font-mono text-xs font-semibold text-forest">
                {reg.registration_code}
              </p>
              <h1 className="mt-1 font-serif text-3xl font-semibold">
                {reg.full_name}
              </h1>
            </div>
            <span className="border border-forest/20 bg-ivory px-3 py-1 text-xs font-semibold uppercase">
              {reg.status}
            </span>
          </div>

          <dl className="grid gap-4 border-t border-forest/10 pt-4 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-xs uppercase text-muted">Số điện thoại</dt>
              <dd className="font-medium">{reg.phone}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase text-muted">Email</dt>
              <dd className="font-medium">{reg.email ?? "—"}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase text-muted">Loại đăng ký</dt>
              <dd className="font-medium uppercase">{reg.registration_type_code}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase text-muted">Số lượng</dt>
              <dd className="font-medium">{reg.attendee_count}</dd>
            </div>
          </dl>

          {reg.notes && (
            <div className="border-t border-forest/10 pt-4 text-sm">
              <p className="text-xs uppercase text-muted">Ghi chú</p>
              <p className="mt-1">{reg.notes}</p>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3 border-t border-forest/10 pt-4">
            <form action={updateRegistrationStatusAction} className="flex gap-2">
              <input type="hidden" name="id" value={reg.id} />
              <select
                name="status"
                defaultValue={reg.status}
                className="border border-forest/20 px-3 py-2 text-xs"
              >
                <option value="pending">Chờ xác nhận</option>
                <option value="confirmed">Đã xác nhận (Cấp vé QR)</option>
                <option value="waitlisted">Danh sách chờ</option>
                <option value="rejected">Từ chối</option>
                <option value="cancelled">Đã hủy</option>
              </select>
              <button
                type="submit"
                className="cursor-pointer bg-forest px-4 py-2 text-xs font-semibold text-white"
              >
                Cập nhật trạng thái
              </button>
            </form>

            <form action={softDeleteRegistrationAction}>
              <input type="hidden" name="id" value={reg.id} />
              <button
                type="submit"
                className="cursor-pointer border border-red-300 px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-50"
              >
                Lưu trữ (Soft delete)
              </button>
            </form>
          </div>
        </div>

        <div className="border border-forest/15 bg-white p-6 text-ink lg:col-span-5">
          <h2 className="font-serif text-xl font-semibold">Vé điện tử QR</h2>
          {!tickets || tickets.length === 0 ? (
            <p className="mt-3 text-xs text-muted">
              Chưa có vé QR. Chuyển trạng thái sang &ldquo;Đã xác nhận&rdquo; để
              hệ thống tự động phát hành vé.
            </p>
          ) : (
            <div className="mt-4 space-y-4">
              {tickets.map((t) => (
                <div key={t.id} className="flex flex-col items-start gap-2">
                  <QRDisplay qrToken={t.qr_token} ticketCode={t.ticket_code} />
                  <p className="text-xs uppercase text-muted">
                    Trạng thái vé: <strong>{t.status}</strong>
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
