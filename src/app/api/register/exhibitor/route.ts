import { NextRequest, NextResponse } from "next/server";
import { exhibitorRegistrationSchema } from "@/lib/validation/registrations";
import { createSupabaseAdminClient } from "@/lib/supabase/server";
import { checkRateLimit } from "@/lib/security/rate-limit";

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
      "unknown";
    const rate = checkRateLimit(`exhibitor:${ip}`, 8, 60_000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Bạn gửi yêu cầu quá nhanh. Vui lòng thử lại sau ít phút." },
        { status: 429 }
      );
    }

    const body: unknown = await request.json();
    const parsed = exhibitorRegistrationSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Dữ liệu đăng ký không hợp lệ",
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const admin = createSupabaseAdminClient();
    if (!admin) {
      return NextResponse.json(
        {
          error:
            "Hệ thống cơ sở dữ liệu Supabase chưa được cấu hình. Vui lòng thiết lập biến môi trường để lưu hồ sơ.",
        },
        { status: 503 }
      );
    }

    const { data: settings } = await admin
      .from("event_settings")
      .select("exhibitor_reg_open")
      .limit(1)
      .single();

    if (settings && settings.exhibitor_reg_open === false) {
      return NextResponse.json(
        { error: "Cổng đăng ký gian hàng hiện đang tạm đóng." },
        { status: 403 }
      );
    }

    // Prevent accidental duplicate submission within 10 minutes
    const tenMinutesAgo = new Date(Date.now() - 10 * 60_000).toISOString();
    const { data: existing } = await admin
      .from("exhibitors")
      .select("id")
      .eq("phone", parsed.data.phone)
      .eq("email", parsed.data.email)
      .gte("created_at", tenMinutesAgo)
      .limit(1);

    if (existing && existing.length > 0) {
      return NextResponse.json(
        {
          error:
            "Hồ sơ với số điện thoại và email này vừa được gửi trước đó. Ban Tổ chức đã ghi nhận và sẽ liên hệ với bạn.",
        },
        { status: 409 }
      );
    }

    const { data: inserted, error: insertError } = await admin
      .from("exhibitors")
      .insert({
        business_name: parsed.data.businessName,
        representative_name: parsed.data.representativeName,
        phone: parsed.data.phone,
        email: parsed.data.email,
        product_category: parsed.data.productCategory,
        booth_count: parsed.data.boothCount,
        support_requirements: parsed.data.supportRequirements ?? "",
        notes: parsed.data.notes ?? "",
        privacy_consent: parsed.data.privacyConsent,
        status: "submitted",
      })
      .select("id, status, created_at")
      .single();

    if (insertError || !inserted) {
      return NextResponse.json(
        { error: "Không thể lưu hồ sơ đăng ký. Vui lòng thử lại sau." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        id: inserted.id,
        status: inserted.status,
        message:
          "Đã tiếp nhận hồ sơ đăng ký gian hàng. Ban Tổ chức sẽ liên hệ xác nhận trong thời gian sớm nhất.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Yêu cầu không hợp lệ." },
      { status: 400 }
    );
  }
}
