"use server";

import { randomBytes } from "crypto";
import { revalidatePath } from "next/cache";
import { requireStaffRole, type StaffRole } from "@/lib/permissions/rbac";
import { createSupabaseAdminClient } from "@/lib/supabase/server";
import { signTicketToken } from "@/lib/qr/token";
import { writeAuditLog } from "@/lib/audit/log";
import { FEATURED_ACTIVITIES } from "@/data/event-content";

// --- MEDIA & GALLERY ---
export async function deleteMediaAssetAction(formData: FormData) {
  const session = await requireStaffRole(["admin", "content_editor"]);
  const id = String(formData.get("id") ?? "");
  const storagePath = String(formData.get("storagePath") ?? "");
  if (!id) return;

  const admin = createSupabaseAdminClient();
  if (!admin) return;

  if (storagePath) {
    await admin.storage.from("event-media").remove([storagePath]);
  }
  await admin.from("media_assets").delete().eq("id", id);

  await writeAuditLog({
    actorId: session.userId,
    action: "delete_media_asset",
    entityType: "media_assets",
    entityId: id,
  });

  revalidatePath("/admin/media");
  revalidatePath("/gallery");
}

export async function toggleGalleryPublishAction(formData: FormData) {
  const session = await requireStaffRole(["admin", "content_editor"]);
  const id = String(formData.get("id") ?? "");
  const nextPublished = formData.get("nextPublished") === "true";
  if (!id) return;

  const admin = createSupabaseAdminClient();
  if (!admin) return;

  await admin
    .from("gallery")
    .update({ is_published: nextPublished })
    .eq("id", id);

  await writeAuditLog({
    actorId: session.userId,
    action: "toggle_gallery_publish",
    entityType: "gallery",
    entityId: id,
    newData: { is_published: nextPublished },
  });

  revalidatePath("/admin/media");
  revalidatePath("/gallery");
}

// --- ACTIVITIES ---
export async function upsertActivityAction(formData: FormData) {
  const session = await requireStaffRole(["admin", "content_editor"]);
  const id = String(formData.get("id") ?? "").trim();
  const slug = String(formData.get("slug") ?? "").trim();
  const title = String(formData.get("title") ?? "").trim();
  if (!slug || !title) return;

  const admin = createSupabaseAdminClient();
  if (!admin) return;

  const payload = {
    slug,
    title,
    subtitle: String(formData.get("subtitle") ?? "").trim(),
    summary: String(formData.get("summary") ?? "").trim(),
    time_label: String(formData.get("timeLabel") ?? "").trim(),
    location_label: String(formData.get("locationLabel") ?? "").trim(),
    is_tentative: formData.get("isTentative") === "on",
    tentative_note: String(formData.get("tentativeNote") ?? "").trim(),
    is_published: formData.get("isPublished") === "on",
  };

  if (id) {
    await admin.from("activities").update(payload).eq("id", id);
  } else {
    await admin.from("activities").upsert(payload, { onConflict: "slug" });
  }

  await writeAuditLog({
    actorId: session.userId,
    action: "upsert_activity",
    entityType: "activities",
    entityId: id || null,
    newData: { slug, title },
  });

  revalidatePath("/admin/activities");
  revalidatePath("/activities");
}

export async function syncProgramActivitiesAction() {
  const session = await requireStaffRole(["admin", "content_editor"]);
  const admin = createSupabaseAdminClient();
  if (!admin) return;

  await admin
    .from("activities")
    .delete()
    .in("slug", [
      "banh-loc-que-huong",
      "ao-dai-viet-sac-xuan",
      "quang-tri-buoc-chan-xanh",
      "khai-mac-van-nghe-ao-dai-doan-trang",
      "banh-mi-yeu-thuong-va-workshop-xanh",
      "workshop-danh-thuc-sinh-khi",
    ]);

  const rows = FEATURED_ACTIVITIES.map((a, idx) => ({
    slug: a.slug,
    title: a.title,
    subtitle: a.subtitle,
    summary: a.summary,
    time_label: a.timeLabel,
    location_label: a.locationLabel,
    is_tentative: a.isTentative,
    tentative_note: a.tentativeNote ?? "",
    is_published: true,
    sort_order: idx + 1,
  }));

  await admin.from("activities").upsert(rows, { onConflict: "slug" });

  await writeAuditLog({
    actorId: session.userId,
    action: "sync_program_activities",
    entityType: "activities",
    entityId: null,
    newData: { count: rows.length },
  });

  revalidatePath("/admin/activities");
  revalidatePath("/activities");
  revalidatePath("/");
}

// --- SCHEDULE ---
export async function createScheduleSlotAction(formData: FormData) {
  const session = await requireStaffRole(["admin", "content_editor"]);
  const eventDate = String(formData.get("eventDate") ?? "").trim();
  const startTime = String(formData.get("startTime") ?? "").trim();
  const title = String(formData.get("title") ?? "").trim();
  if (!eventDate || !startTime || !title) return;

  const dayThemes: Record<string, string> = {
    "2026-12-31": "Ngày 01 – GIEO MẦM",
    "2027-01-01": "Ngày 02 – LAN TỎA",
    "2027-01-02": "Ngày 03 – KẾT NỐI",
  };

  const admin = createSupabaseAdminClient();
  if (!admin) return;

  const { data } = await admin
    .from("event_schedule")
    .insert({
      event_date: eventDate,
      day_theme: dayThemes[eventDate] ?? "Lịch trình lễ hội",
      start_time: startTime,
      end_time: String(formData.get("endTime") ?? "").trim() || null,
      title,
      description: String(formData.get("description") ?? "").trim(),
      location: String(formData.get("location") ?? "").trim(),
      is_tentative: formData.get("isTentative") === "on",
      sort_order: Number(formData.get("sortOrder") ?? 0) || 0,
    })
    .select("id")
    .single();

  await writeAuditLog({
    actorId: session.userId,
    action: "create_schedule_slot",
    entityType: "event_schedule",
    entityId: data?.id ?? null,
    newData: { eventDate, startTime, title },
  });

  revalidatePath("/admin/schedule");
  revalidatePath("/schedule");
  revalidatePath("/lich-trinh");
  revalidatePath("/");
}

export async function deleteScheduleSlotAction(formData: FormData) {
  const session = await requireStaffRole(["admin", "content_editor"]);
  const id = String(formData.get("id") ?? "");
  if (!id) return;

  const admin = createSupabaseAdminClient();
  if (!admin) return;

  await admin.from("event_schedule").delete().eq("id", id);
  await writeAuditLog({
    actorId: session.userId,
    action: "delete_schedule_slot",
    entityType: "event_schedule",
    entityId: id,
  });

  revalidatePath("/admin/schedule");
  revalidatePath("/schedule");
  revalidatePath("/lich-trinh");
  revalidatePath("/");
}

// --- PARTNERS ---
export async function createPartnerAction(formData: FormData) {
  const session = await requireStaffRole(["admin", "content_editor"]);
  const name = String(formData.get("name") ?? "").trim();
  const tier = String(formData.get("tier") ?? "partner");
  if (!name) return;

  const validTier = [
    "organizer",
    "co_organizer",
    "sponsor",
    "media_partner",
  ].includes(tier)
    ? tier
    : "sponsor";

  const admin = createSupabaseAdminClient();
  if (!admin) return;

  const { data } = await admin
    .from("partners")
    .insert({
      name,
      tier: validTier,
      website_url: String(formData.get("websiteUrl") ?? "").trim() || null,
      is_confirmed: formData.get("isConfirmed") === "on",
      is_published: formData.get("isPublished") === "on",
    })
    .select("id")
    .single();

  await writeAuditLog({
    actorId: session.userId,
    action: "create_partner",
    entityType: "partners",
    entityId: data?.id ?? null,
    newData: { name, tier: validTier },
  });

  revalidatePath("/admin/partners");
}

export async function togglePartnerAction(formData: FormData) {
  const session = await requireStaffRole(["admin", "content_editor"]);
  const id = String(formData.get("id") ?? "");
  const field = String(formData.get("field") ?? "");
  const nextVal = formData.get("nextVal") === "true";
  if (!id || !["is_confirmed", "is_published"].includes(field)) return;

  const admin = createSupabaseAdminClient();
  if (!admin) return;

  await admin
    .from("partners")
    .update({ [field]: nextVal })
    .eq("id", id);

  revalidatePath("/admin/partners");
}

export async function deletePartnerAction(formData: FormData) {
  const session = await requireStaffRole(["admin", "content_editor"]);
  const id = String(formData.get("id") ?? "");
  if (!id) return;

  const admin = createSupabaseAdminClient();
  if (!admin) return;

  await admin.from("partners").delete().eq("id", id);
  await writeAuditLog({
    actorId: session.userId,
    action: "delete_partner",
    entityType: "partners",
    entityId: id,
  });
  revalidatePath("/admin/partners");
}

// --- WEBSITE CMS ---
export async function upsertWebsitePageAction(formData: FormData) {
  const session = await requireStaffRole(["admin", "content_editor"]);
  const slug = String(formData.get("slug") ?? "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, "-");
  const title = String(formData.get("title") ?? "").trim();
  const body = String(formData.get("body") ?? "").trim();
  if (!slug || !title) return;

  const admin = createSupabaseAdminClient();
  if (!admin) return;

  await admin.from("website_pages").upsert(
    {
      slug,
      title,
      content: { body },
      is_published: formData.get("isPublished") === "on",
    },
    { onConflict: "slug" }
  );

  await writeAuditLog({
    actorId: session.userId,
    action: "upsert_website_page",
    entityType: "website_pages",
    newData: { slug, title },
  });

  revalidatePath("/admin/website/pages");
}

export async function upsertWebsiteNavAction(formData: FormData) {
  const session = await requireStaffRole(["admin", "content_editor"]);
  const location = String(formData.get("location") ?? "header");
  const label = String(formData.get("label") ?? "").trim();
  const href = String(formData.get("href") ?? "").trim();
  const sortOrder = Number(formData.get("sortOrder") ?? 0) || 0;
  if (!label || !href) return;

  const admin = createSupabaseAdminClient();
  if (!admin) return;

  await admin.from("website_navigation").insert({
    location: location === "footer" ? "footer" : "header",
    label,
    href,
    sort_order: sortOrder,
    is_visible: true,
  });

  await writeAuditLog({
    actorId: session.userId,
    action: "create_website_nav",
    entityType: "website_navigation",
    newData: { location, label, href },
  });

  revalidatePath("/admin/website/navigation");
}

export async function deleteWebsiteNavAction(formData: FormData) {
  await requireStaffRole(["admin", "content_editor"]);
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  const admin = createSupabaseAdminClient();
  if (!admin) return;
  await admin.from("website_navigation").delete().eq("id", id);
  revalidatePath("/admin/website/navigation");
}

export async function upsertWebsiteSeoAction(formData: FormData) {
  const session = await requireStaffRole(["admin", "content_editor"]);
  const routePath = String(formData.get("routePath") ?? "/").trim();
  const metaTitle = String(formData.get("metaTitle") ?? "").trim();
  const metaDescription = String(formData.get("metaDescription") ?? "").trim();
  const ogImageUrl = String(formData.get("ogImageUrl") ?? "").trim() || null;
  if (!routePath || !metaTitle) return;

  const admin = createSupabaseAdminClient();
  if (!admin) return;

  await admin.from("website_seo").upsert(
    {
      route_path: routePath,
      meta_title: metaTitle,
      meta_description: metaDescription,
      og_image_url: ogImageUrl,
    },
    { onConflict: "route_path" }
  );

  await writeAuditLog({
    actorId: session.userId,
    action: "upsert_website_seo",
    entityType: "website_seo",
    newData: { routePath, metaTitle },
  });

  revalidatePath("/admin/website/seo");
}

// --- MANUAL TICKET ISSUANCE ---
export async function issueManualTicketAction(formData: FormData) {
  const session = await requireStaffRole([
    "admin",
    "registration_manager",
    "payment_manager",
  ]);
  const holderName = String(formData.get("holderName") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const ticketTypeLabel = String(
    formData.get("ticketTypeLabel") ?? "Vé khách mời"
  ).trim();
  if (!holderName || !phone) return;

  const admin = createSupabaseAdminClient();
  if (!admin) return;

  const regCode = `VFF27-REG-${randomBytes(3).toString("hex").toUpperCase()}`;
  const { data: reg } = await admin
    .from("registrations")
    .insert({
      registration_code: regCode,
      registration_type_code: "manual_ticket",
      full_name: holderName,
      phone,
      attendee_count: 1,
      source: "admin_manual_ticket",
      status: "confirmed",
    })
    .select("id")
    .single();

  if (!reg) return;

  const ticketCode = `VFF27-TK-${randomBytes(4).toString("hex").toUpperCase()}`;
  await admin.from("event_tickets").insert({
    registration_id: reg.id,
    ticket_code: ticketCode,
    qr_token: signTicketToken(ticketCode),
    ticket_type_label: ticketTypeLabel,
    holder_name: holderName,
    status: "issued",
  });

  await writeAuditLog({
    actorId: session.userId,
    action: "issue_manual_event_ticket",
    entityType: "event_tickets",
    entityId: reg.id,
    newData: { ticketCode, holderName, ticketTypeLabel },
  });

  revalidatePath("/admin/tickets");
  revalidatePath("/admin/registrations");
  revalidatePath("/admin");
}

// --- STAFF USER MANAGEMENT ---
export async function createStaffUserAction(formData: FormData) {
  const session = await requireStaffRole(["admin"]);
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "").trim();
  const fullName = String(formData.get("fullName") ?? "").trim();
  const role = String(formData.get("role") ?? "checkin_staff") as StaffRole;
  if (!email || password.length < 6 || !fullName) return;

  const admin = createSupabaseAdminClient();
  if (!admin) return;

  const { data: created, error } = await admin.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { full_name: fullName },
  });

  if (error || !created.user) return;

  await admin.from("profiles").upsert({
    id: created.user.id,
    full_name: fullName,
    email,
    is_active: true,
  });

  await admin.from("user_roles").upsert(
    {
      user_id: created.user.id,
      role,
    },
    { onConflict: "user_id,role" }
  );

  await writeAuditLog({
    actorId: session.userId,
    action: "create_staff_user",
    entityType: "profiles",
    entityId: created.user.id,
    newData: { email, fullName, role },
  });

  revalidatePath("/admin/users");
}

export async function toggleStaffActiveAction(formData: FormData) {
  const session = await requireStaffRole(["admin"]);
  const userId = String(formData.get("userId") ?? "");
  const nextActive = formData.get("nextActive") === "true";
  if (!userId || userId === session.userId) return;

  const admin = createSupabaseAdminClient();
  if (!admin) return;

  await admin
    .from("profiles")
    .update({ is_active: nextActive })
    .eq("id", userId);

  await writeAuditLog({
    actorId: session.userId,
    action: "toggle_staff_active",
    entityType: "profiles",
    entityId: userId,
    newData: { is_active: nextActive },
  });

  revalidatePath("/admin/users");
}

// --- NOTIFICATIONS ---
export async function createNotificationAction(formData: FormData) {
  const session = await requireStaffRole(["admin"]);
  const title = String(formData.get("title") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();
  if (!title || !message) return;

  const admin = createSupabaseAdminClient();
  if (!admin) return;

  await admin.from("admin_notifications").insert({
    title,
    message,
    category: "announcement",
    is_read: false,
  });

  await writeAuditLog({
    actorId: session.userId,
    action: "create_admin_notification",
    entityType: "admin_notifications",
    newData: { title },
  });

  revalidatePath("/admin/notifications");
}

export async function markNotificationsReadAction() {
  await requireStaffRole([
    "admin",
    "content_editor",
    "registration_manager",
    "payment_manager",
    "checkin_staff",
  ]);
  const admin = createSupabaseAdminClient();
  if (!admin) return;
  await admin
    .from("admin_notifications")
    .update({ is_read: true })
    .eq("is_read", false);
  revalidatePath("/admin/notifications");
}

// --- BUFFET TICKET TYPES ---
export async function updateBuffetTicketTypeAction(formData: FormData) {
  const session = await requireStaffRole(["admin", "payment_manager"]);
  const id = String(formData.get("id") ?? "");
  const priceVnd = Number(formData.get("priceVnd") ?? 0);
  const isActive = formData.get("isActive") === "on";
  const isPriceConfirmed = formData.get("isPriceConfirmed") === "on";
  if (!id || priceVnd < 0) return;

  const admin = createSupabaseAdminClient();
  if (!admin) return;

  await admin
    .from("buffet_ticket_types")
    .update({
      price_vnd: priceVnd,
      is_active: isActive,
      is_price_confirmed: isPriceConfirmed,
    })
    .eq("id", id);

  await writeAuditLog({
    actorId: session.userId,
    action: "update_buffet_ticket_type",
    entityType: "buffet_ticket_types",
    entityId: id,
    newData: { price_vnd: priceVnd, is_active: isActive, is_price_confirmed: isPriceConfirmed },
  });

  revalidatePath("/admin/settings");
  revalidatePath("/admin/buffet/orders");
}
