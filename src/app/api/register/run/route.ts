import { NextRequest, NextResponse } from "next/server";
import { runnerRegistrationSchema } from "@/lib/validation/registrations";
import { createSupabaseAdminClient } from "@/lib/supabase/server";
import { checkRateLimit } from "@/lib/security/rate-limit";

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
      "unknown";
    const rate = checkRateLimit(`run:${ip}`, 8, 60_000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Bạn gửi yêu cầu quá nhanh. Vui lòng thử lại sau." },
        { status: 429 }
      );
    }

    const body: unknown = await request.json();
    const parsed = runnerRegistrationSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Thông tin đăng ký giải chạy không hợp lệ",
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const admin = createSupabaseAdminClient();
    if (!admin) {
      return NextResponse.json(
        { error: "Hệ thống cơ sở dữ liệu Supabase chưa được cấu hình." },
        { status: 503 }
      );
    }

    const { data: settings } = await admin
      .from("event_settings")
      .select("runner_reg_open")
      .limit(1)
      .single();

    if (!settings?.runner_reg_open) {
      return NextResponse.json(
        {
          error:
            "Cổng đăng ký giải chạy Quảng Trị – Bước chân xanh chưa được mở chính thức.",
        },
        { status: 403 }
      );
    }

    const ageAtEvent = 2027 - parsed.data.birthYear;
    if (ageAtEvent < 18 && !parsed.data.guardianConsent) {
      return NextResponse.json(
        {
          error:
            "Người tham gia dưới 18 tuổi cần có xác nhận đồng ý của phụ huynh/người giám hộ.",
        },
        { status: 400 }
      );
    }

    const { data: inserted, error: insertError } = await admin
      .from("runners")
      .insert({
        full_name: parsed.data.fullName,
        birth_year: parsed.data.birthYear,
        phone: parsed.data.phone,
        organization: parsed.data.organization ?? "",
        distance: parsed.data.distance,
        shirt_size: parsed.data.shirtSize ?? "",
        emergency_contact_name: parsed.data.emergencyContactName,
        emergency_contact_phone: parsed.data.emergencyContactPhone,
        accepted_rules: parsed.data.acceptedRules,
        guardian_consent: parsed.data.guardianConsent,
        privacy_consent: parsed.data.privacyConsent,
        status: "registered",
      })
      .select("id, status")
      .single();

    if (insertError || !inserted) {
      return NextResponse.json(
        { error: "Không thể lưu thông tin đăng ký giải chạy." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        id: inserted.id,
        status: inserted.status,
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
