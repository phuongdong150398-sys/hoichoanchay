import { NextRequest, NextResponse } from "next/server";
import { randomBytes } from "crypto";
import { visitorRegistrationSchema } from "@/lib/validation/registrations";
import { createSupabaseAdminClient } from "@/lib/supabase/server";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { signTicketToken } from "@/lib/qr/token";

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
      "unknown";
    if (!checkRateLimit(`visitor:${ip}`, 10, 60_000).allowed) {
      return NextResponse.json(
        { error: "Bạn gửi quá nhanh. Vui lòng thử lại sau." },
        { status: 429 }
      );
    }

    const body: unknown = await request.json();
    const parsed = visitorRegistrationSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Thông tin đăng ký tham quan không hợp lệ",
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

    const { data: regType } = await admin
      .from("registration_types")
      .select("is_enabled, requires_approval, issue_qr_ticket")
      .eq("code", "visitor")
      .single();

    if (regType && regType.is_enabled === false) {
      return NextResponse.json(
        { error: "Cổng đăng ký tham quan hiện đang tạm đóng." },
        { status: 403 }
      );
    }

    const autoConfirm = regType ? !regType.requires_approval : true;
    const issueQr = regType ? regType.issue_qr_ticket : true;
    const registrationCode = `VFF27-REG-${randomBytes(3)
      .toString("hex")
      .toUpperCase()}`;

    const { data: reg, error: regErr } = await admin
      .from("registrations")
      .insert({
        registration_code: registrationCode,
        registration_type_code: "visitor",
        full_name: parsed.data.fullName,
        phone: parsed.data.phone,
        email: parsed.data.email || null,
        attendance_date: parsed.data.attendanceDate,
        attendee_count: parsed.data.attendeeCount,
        notes: parsed.data.notes ?? "",
        source: "visitor_web",
        status: autoConfirm ? "confirmed" : "pending",
      })
      .select("id, registration_code, status")
      .single();

    if (regErr || !reg) {
      return NextResponse.json(
        { error: "Không thể lưu thông tin đăng ký." },
        { status: 500 }
      );
    }

    let ticket: { ticketCode: string; qrToken: string } | null = null;
    if (autoConfirm && issueQr) {
      const ticketCode = `VFF27-TK-${randomBytes(4)
        .toString("hex")
        .toUpperCase()}`;
      const qrToken = signTicketToken(ticketCode);
      await admin.from("event_tickets").insert({
        registration_id: reg.id,
        ticket_code: ticketCode,
        qr_token: qrToken,
        ticket_type_label: "Vé Khách tham quan",
        holder_name: parsed.data.fullName,
        allowed_dates: [parsed.data.attendanceDate],
        status: "issued",
      });
      ticket = { ticketCode, qrToken };
    }

    return NextResponse.json(
      {
        ok: true,
        registrationCode: reg.registration_code,
        status: reg.status,
        ticket,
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
