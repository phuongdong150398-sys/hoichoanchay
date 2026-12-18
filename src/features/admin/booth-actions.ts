"use server";

import { revalidatePath } from "next/cache";
import { requireStaffRole } from "@/lib/permissions/rbac";
import { createSupabaseAdminClient } from "@/lib/supabase/server";
import { INITIAL_BOOTHS, type BoothStatus } from "@/data/booth-map";
import { writeAuditLog } from "@/lib/audit/log";

export async function seedInitialBoothsAction() {
  const session = await requireStaffRole([
    "admin",
    "registration_manager",
    "content_editor",
  ]);
  const admin = createSupabaseAdminClient();
  if (!admin) return;

  const { data: existingMap } = await admin
    .from("venue_maps")
    .select("id")
    .limit(1)
    .single();

  let mapId = existingMap?.id;
  if (!mapId) {
    const { data: createdMap } = await admin
      .from("venue_maps")
      .insert({
        name: "Sơ đồ Hội chợ Ẩm thực Thuần chay — Bảo tàng Quảng Trị",
        version: 1,
        status: "published",
      })
      .select("id")
      .single();
    mapId = createdMap?.id;
  }

  if (!mapId) return;

  const rows = INITIAL_BOOTHS.map((b) => ({
    venue_map_id: mapId,
    booth_code: b.boothCode,
    booth_group: b.boothGroup,
    width_m: b.widthM,
    depth_m: b.depthM,
    position_x: b.positionX,
    position_y: b.positionY,
    booth_status: b.status,
    needs_verification: b.needsVerification,
    status_note: b.statusNote,
  }));

  await admin.from("booths").upsert(rows, { onConflict: "booth_code" });

  await writeAuditLog({
    actorId: session.userId,
    action: "seed_initial_booths",
    entityType: "booths",
    newData: { count: rows.length },
  });

  revalidatePath("/admin/booth-map");
  revalidatePath("/so-do-gian-hang");
}

export async function updateBoothAction(formData: FormData) {
  const session = await requireStaffRole([
    "admin",
    "registration_manager",
    "content_editor",
  ]);
  const id = String(formData.get("id") ?? "");
  const boothCode = String(formData.get("boothCode") ?? "");
  const boothStatus = String(formData.get("boothStatus") ?? "pending") as BoothStatus;
  if (!id || !boothCode) return;

  const admin = createSupabaseAdminClient();
  if (!admin) return;

  const payload = {
    booth_status: boothStatus,
    position_x: Number(formData.get("positionX") ?? 0) || 0,
    position_y: Number(formData.get("positionY") ?? 0) || 0,
    needs_verification: formData.get("needsVerification") === "on",
    status_note: String(formData.get("statusNote") ?? "").trim(),
    public_name: String(formData.get("publicName") ?? "").trim(),
    public_category: String(formData.get("publicCategory") ?? "").trim(),
    public_description: String(formData.get("publicDescription") ?? "").trim(),
    is_public_profile: formData.get("isPublicProfile") === "on",
  };

  await admin.from("booths").update(payload).eq("id", id);

  await writeAuditLog({
    actorId: session.userId,
    action: "update_booth",
    entityType: "booths",
    entityId: id,
    newData: { boothCode, booth_status: boothStatus },
  });

  revalidatePath("/admin/booth-map");
  revalidatePath("/so-do-gian-hang");
  revalidatePath(`/gian-hang/${boothCode}`);
}

export async function reviewBoothApplicationAction(formData: FormData) {
  const session = await requireStaffRole(["admin", "registration_manager"]);
  const appId = String(formData.get("appId") ?? "");
  const decision = String(formData.get("decision") ?? "");
  if (!appId || !["approved", "rejected"].includes(decision)) return;

  const admin = createSupabaseAdminClient();
  if (!admin) return;

  const { data: app } = await admin
    .from("booth_applications")
    .select("*")
    .eq("id", appId)
    .single();
  if (!app) return;

  if (decision === "approved") {
    // Check no other application is already approved for this booth_code
    const { data: existingApproved } = await admin
      .from("booth_applications")
      .select("id")
      .eq("requested_booth_code", app.requested_booth_code)
      .eq("application_status", "approved")
      .limit(1);

    if (existingApproved && existingApproved.length > 0) {
      return;
    }

    await admin
      .from("booth_applications")
      .update({
        application_status: "approved",
        reviewed_at: new Date().toISOString(),
        reviewed_by: session.userId,
      })
      .eq("id", appId);

    // Reject competing pending applications for the same booth code
    await admin
      .from("booth_applications")
      .update({
        application_status: "rejected",
        reviewed_at: new Date().toISOString(),
        reviewed_by: session.userId,
      })
      .eq("requested_booth_code", app.requested_booth_code)
      .eq("application_status", "pending")
      .neq("id", appId);

    // Sync booth status and exhibitor status
    if (app.exhibitor_id) {
      const { data: ex } = await admin
        .from("exhibitors")
        .select("business_name, product_category")
        .eq("id", app.exhibitor_id)
        .single();

      await admin
        .from("exhibitors")
        .update({ status: "approved" })
        .eq("id", app.exhibitor_id);

      await admin
        .from("booths")
        .update({
          booth_status: "reserved",
          exhibitor_id: app.exhibitor_id,
          needs_verification: false,
          status_note: "Đã xác nhận bởi Ban Tổ chức",
          public_name: ex?.business_name ?? "",
          public_category: ex?.product_category ?? "",
        })
        .eq("booth_code", app.requested_booth_code);
    }
  } else {
    await admin
      .from("booth_applications")
      .update({
        application_status: "rejected",
        reviewed_at: new Date().toISOString(),
        reviewed_by: session.userId,
      })
      .eq("id", appId);
  }

  await writeAuditLog({
    actorId: session.userId,
    action: `booth_application_${decision}`,
    entityType: "booth_applications",
    entityId: appId,
    newData: { booth_code: app.requested_booth_code, decision },
  });

  revalidatePath("/admin/booth-map");
  revalidatePath("/admin/exhibitors");
  revalidatePath("/so-do-gian-hang");
  revalidatePath(`/gian-hang/${app.requested_booth_code}`);
}
