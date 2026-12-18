import Link from "next/link";
import { requireStaffRole } from "@/lib/permissions/rbac";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { BOOTH_STATUS_META, type BoothStatus } from "@/data/booth-map";
import {
  reviewBoothApplicationAction,
  seedInitialBoothsAction,
  updateBoothAction,
} from "@/features/admin/booth-actions";
import { QRDisplay } from "@/components/ticketing/QRDisplay";

export default async function AdminBoothMapPage() {
  await requireStaffRole(["admin", "registration_manager", "content_editor"]);
  const supabase = await createSupabaseServerClient();
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://hoichoamthuc.vercel.app";

  let booths: Array<{
    id: string;
    booth_code: string;
    booth_group: string;
    width_m: number;
    depth_m: number;
    position_x: number;
    position_y: number;
    booth_status: BoothStatus;
    needs_verification: boolean;
    status_note: string;
    public_name: string;
    public_category: string;
    public_description: string;
    is_public_profile: boolean;
  }> = [];

  let apps: Array<{
    id: string;
    requested_booth_code: string;
    application_status: string;
    submitted_at: string;
    exhibitors: {
      business_name: string;
      representative_name: string;
      phone: string;
    } | null;
  }> = [];

  if (supabase) {
    const [bRes, aRes] = await Promise.all([
      supabase.from("booths").select("*").order("booth_code"),
      supabase
        .from("booth_applications")
        .select(
          "id, requested_booth_code, application_status, submitted_at, exhibitors(business_name, representative_name, phone)"
        )
        .order("submitted_at", { ascending: false }),
    ]);
    booths = (bRes.data as typeof booths) ?? [];
    apps = (aRes.data as unknown as typeof apps) ?? [];
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-semibold">
            Quản lý Sơ đồ Gian hàng (Booth Map)
          </h1>
          <p className="mt-1 text-sm text-muted">
            Đồng bộ trực tiếp với trang <code>/so-do-gian-hang</code> và trang
            chi tiết <code>/gian-hang/[code]</code>.
          </p>
        </div>

        <div className="flex gap-2">
          <Link
            href="/so-do-gian-hang"
            target="_blank"
            className="border border-forest bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-forest"
          >
            Xem Sơ đồ công khai →
          </Link>
          {booths.length === 0 && (
            <form action={seedInitialBoothsAction}>
              <button
                type="submit"
                className="cursor-pointer bg-forest px-4 py-2 text-xs font-bold uppercase tracking-wider text-white"
              >
                Khởi tạo 33 Gian hàng từ Sơ đồ chuẩn
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Pending Booth Applications Queue */}
      {apps.length > 0 && (
        <div className="border border-forest/20 bg-white p-6 text-ink">
          <h2 className="font-serif text-xl font-semibold">
            Hồ sơ đăng ký chọn mã gian hàng ({apps.length})
          </h2>
          <div className="mt-4 divide-y divide-forest/10 text-sm">
            {apps.map((app) => (
              <div
                key={app.id}
                className="flex flex-col justify-between gap-3 py-3 sm:flex-row sm:items-center"
              >
                <div>
                  <p className="font-semibold">
                    Gian {app.requested_booth_code} —{" "}
                    {app.exhibitors?.business_name ?? "Đơn vị"}
                  </p>
                  <p className="text-xs text-muted">
                    {app.exhibitors?.representative_name} •{" "}
                    {app.exhibitors?.phone} • Trạng thái:{" "}
                    <strong>{app.application_status}</strong>
                  </p>
                </div>
                {app.application_status === "pending" && (
                  <div className="flex gap-2">
                    <form action={reviewBoothApplicationAction}>
                      <input type="hidden" name="appId" value={app.id} />
                      <input type="hidden" name="decision" value="approved" />
                      <button
                        type="submit"
                        className="cursor-pointer bg-forest px-3 py-1.5 text-xs font-semibold text-white"
                      >
                        Duyệt & Gán gian
                      </button>
                    </form>
                    <form action={reviewBoothApplicationAction}>
                      <input type="hidden" name="appId" value={app.id} />
                      <input type="hidden" name="decision" value="rejected" />
                      <button
                        type="submit"
                        className="cursor-pointer border border-red-300 px-3 py-1.5 text-xs font-semibold text-red-700"
                      >
                        Từ chối
                      </button>
                    </form>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Booths Management List */}
      {booths.length === 0 ? (
        <div className="border border-dashed border-forest/25 bg-white p-8 text-center text-sm text-muted">
          Bảng <code>booths</code> trong Supabase chưa có dữ liệu (cần chạy
          migration <code>0005</code> rồi bấm nút{" "}
          <strong>Khởi tạo 33 Gian hàng</strong> ở trên).
        </div>
      ) : (
        <div className="space-y-4">
          {booths.map((b) => (
            <form
              key={b.id}
              action={updateBoothAction}
              className="grid gap-4 border border-forest/15 bg-white p-5 text-ink lg:grid-cols-12"
            >
              <input type="hidden" name="id" value={b.id} />
              <input type="hidden" name="boothCode" value={b.booth_code} />

              <div className="lg:col-span-2">
                <p className="font-serif text-2xl font-semibold text-forest">
                  {b.booth_code}
                </p>
                <p className="text-xs text-muted">
                  Nhóm {b.booth_group} • {b.width_m}×{b.depth_m}m
                </p>
                <Link
                  href={`/gian-hang/${b.booth_code}`}
                  target="_blank"
                  className="mt-1 inline-block text-xs font-semibold text-forest underline"
                >
                  /gian-hang/{b.booth_code}
                </Link>
              </div>

              <div className="grid gap-3 sm:grid-cols-3 lg:col-span-7">
                <div>
                  <label className="block text-[11px] font-semibold uppercase">
                    Trạng thái
                  </label>
                  <select
                    name="boothStatus"
                    defaultValue={b.booth_status}
                    className="mt-1 w-full border border-forest/20 px-2.5 py-1.5 text-xs"
                  >
                    {(Object.keys(BOOTH_STATUS_META) as BoothStatus[]).map(
                      (st) => (
                        <option key={st} value={st}>
                          {BOOTH_STATUS_META[st].label}
                        </option>
                      )
                    )}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase">
                    Tọa độ X / Y
                  </label>
                  <div className="mt-1 flex gap-1.5">
                    <input
                      name="positionX"
                      type="number"
                      defaultValue={b.position_x}
                      className="w-20 border border-forest/20 px-2 py-1.5 text-xs"
                    />
                    <input
                      name="positionY"
                      type="number"
                      defaultValue={b.position_y}
                      className="w-20 border border-forest/20 px-2 py-1.5 text-xs"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase">
                    Tên đơn vị công khai
                  </label>
                  <input
                    name="publicName"
                    defaultValue={b.public_name}
                    className="mt-1 w-full border border-forest/20 px-2.5 py-1.5 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase">
                    Sản phẩm
                  </label>
                  <input
                    name="publicCategory"
                    defaultValue={b.public_category}
                    className="mt-1 w-full border border-forest/20 px-2.5 py-1.5 text-xs"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-semibold uppercase">
                    Ghi chú trạng thái
                  </label>
                  <input
                    name="statusNote"
                    defaultValue={b.status_note}
                    className="mt-1 w-full border border-forest/20 px-2.5 py-1.5 text-xs"
                  />
                </div>
                <div className="flex flex-wrap items-center gap-4 sm:col-span-3 text-xs">
                  <label className="flex items-center gap-1.5">
                    <input
                      type="checkbox"
                      name="isPublicProfile"
                      defaultChecked={b.is_public_profile}
                    />
                    <span>Công khai tên đơn vị</span>
                  </label>
                  <label className="flex items-center gap-1.5">
                    <input
                      type="checkbox"
                      name="needsVerification"
                      defaultChecked={b.needs_verification}
                    />
                    <span>Cần đối chiếu BTC</span>
                  </label>
                  <button
                    type="submit"
                    className="cursor-pointer bg-forest px-4 py-1.5 text-xs font-semibold text-white"
                  >
                    Lưu gian {b.booth_code}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-center lg:col-span-3">
                <div className="scale-75 origin-center">
                  <QRDisplay
                    qrToken={`${siteUrl}/gian-hang/${b.booth_code}`}
                    ticketCode={`GIAN-${b.booth_code}`}
                  />
                </div>
              </div>
            </form>
          ))}
        </div>
      )}
    </div>
  );
}
