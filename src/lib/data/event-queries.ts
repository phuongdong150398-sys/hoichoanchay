import { createSupabaseServerClient } from "@/lib/supabase/server";
import { SCHEDULE_DAYS } from "@/data/event-content";
import { INITIAL_BOOTHS, type BoothItem, type BoothStatus } from "@/data/booth-map";
import type { ScheduleDay, ScheduleSlot } from "@/types/event";

export async function getScheduleDays(): Promise<ScheduleDay[]> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return SCHEDULE_DAYS;

  const { data: rows } = await supabase
    .from("event_schedule")
    .select("*")
    .eq("is_published", true)
    .order("event_date")
    .order("sort_order");

  if (!rows || rows.length === 0) {
    return SCHEDULE_DAYS;
  }

  const dayMeta: Record<
    string,
    { dateLabel: string; dayNumberLabel: string; themeName: string; themeTitle: string; themeSubtitle: string }
  > = {
    "2026-12-31": {
      dateLabel: "31/12/2026",
      dayNumberLabel: "Ngày 01",
      themeName: "GIEO MẦM",
      themeTitle: "31/12/2026 — GIEO MẦM",
      themeSubtitle: "Khởi đầu hành trình xanh",
    },
    "2027-01-01": {
      dateLabel: "01/01/2027",
      dayNumberLabel: "Ngày 02",
      themeName: "LAN TỎA",
      themeTitle: "01/01/2027 — LAN TỎA",
      themeSubtitle: "Trao yêu thương – Gửi an lành",
    },
    "2027-01-02": {
      dateLabel: "02/01/2027",
      dayNumberLabel: "Ngày 03",
      themeName: "KẾT NỐI",
      themeTitle: "02/01/2027 — KẾT NỐI",
      themeSubtitle: "Hội tụ những giá trị xanh",
    },
  };

  return Object.entries(dayMeta).map(([dateKey, meta]) => {
    const dayRows = rows.filter((r) => r.event_date === dateKey);
    const fallbackDay = SCHEDULE_DAYS.find((d) => d.dateKey === dateKey);
    const hasConfirmedOpeningDay =
      dateKey !== "2026-12-31" ||
      dayRows.some((r) => r.start_time === "18:45");

    const slots: ScheduleSlot[] =
      dayRows.length > 0 && hasConfirmedOpeningDay
        ? dayRows.map((r) => ({
            id: r.id,
            startTime: r.start_time,
            endTime: r.end_time || "",
            time: r.end_time ? `${r.start_time} – ${r.end_time}` : r.start_time,
            title: r.title,
            description: r.description,
            location: r.location,
            category: r.category || "Hoạt động",
            isTentative: Boolean(r.is_tentative),
            registrationHref: r.registration_form_slug
              ? `/register/${r.registration_form_slug}`
              : undefined,
            registrationLabel: r.registration_form_slug
              ? "Đăng ký tham gia"
              : undefined,
            imageSrc: r.image_url || undefined,
          }))
        : fallbackDay?.slots ?? [];

    return {
      dateKey,
      ...meta,
      ceremonyTitle: fallbackDay?.ceremonyTitle,
      ceremonyVenue: fallbackDay?.ceremonyVenue,
      slots,
    };
  });
}

export async function getBooths(): Promise<BoothItem[]> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return INITIAL_BOOTHS;

  const { data: rows } = await supabase
    .from("booths")
    .select(
      "id, booth_code, booth_group, width_m, depth_m, position_x, position_y, booth_status, needs_verification, status_note, public_name, public_category, public_description, public_logo_url, public_image_url, is_public_profile"
    )
    .order("booth_code");

  if (!rows || rows.length === 0) {
    return INITIAL_BOOTHS;
  }

  return rows.map((r) => ({
    id: r.id,
    boothCode: r.booth_code,
    boothGroup: (r.booth_group as BoothItem["boothGroup"]) ?? "A",
    widthM: Number(r.width_m ?? 3),
    depthM: Number(r.depth_m ?? 3),
    positionX: Number(r.position_x ?? 0),
    positionY: Number(r.position_y ?? 0),
    status: (r.booth_status as BoothStatus) ?? "pending",
    needsVerification: Boolean(r.needs_verification),
    statusNote: r.status_note ?? "",
    publicName: r.is_public_profile ? r.public_name ?? "" : "",
    publicCategory: r.is_public_profile ? r.public_category ?? "" : "",
    publicDescription: r.is_public_profile ? r.public_description ?? "" : "",
    publicLogoUrl: r.is_public_profile ? r.public_logo_url : null,
    publicImageUrl: r.is_public_profile ? r.public_image_url : null,
    isPublicProfile: Boolean(r.is_public_profile),
  }));
}

export async function getBoothByCode(code: string): Promise<BoothItem | null> {
  const normalized = code.trim().toUpperCase();
  const booths = await getBooths();
  return booths.find((b) => b.boothCode.toUpperCase() === normalized) ?? null;
}
