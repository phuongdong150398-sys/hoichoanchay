import { NextRequest, NextResponse } from "next/server";
import { randomBytes } from "crypto";
import { createSupabaseAdminClient } from "@/lib/supabase/server";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { signTicketToken } from "@/lib/qr/token";
import type { DynamicFormField } from "@/types/forms";

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
      "unknown";
    if (!checkRateLimit(`dynform:${slug}:${ip}`, 10, 60_000).allowed) {
      return NextResponse.json(
        { error: "Bạn gửi quá nhanh. Vui lòng thử lại sau." },
        { status: 429 }
      );
    }

    const admin = createSupabaseAdminClient();
    if (!admin) {
      return NextResponse.json(
        { error: "Hệ thống Supabase chưa được cấu hình." },
        { status: 503 }
      );
    }

    const { data: form } = await admin
      .from("registration_forms")
      .select("*")
      .eq("slug", slug)
      .eq("status", "published")
      .single();

    if (!form) {
      return NextResponse.json(
        { error: "Biểu mẫu không tồn tại hoặc chưa mở công khai." },
        { status: 404 }
      );
    }

    const now = Date.now();
    if (form.opens_at && now < new Date(form.opens_at).getTime()) {
      return NextResponse.json(
        { error: "Biểu mẫu chưa đến thời gian mở đăng ký." },
        { status: 403 }
      );
    }
    if (form.closes_at && now > new Date(form.closes_at).getTime()) {
      return NextResponse.json(
        { error: "Biểu mẫu đã hết hạn đăng ký." },
        { status: 403 }
      );
    }

    const { data: version } = await admin
      .from("registration_form_versions")
      .select("id, fields_schema")
      .eq("id", form.active_version_id)
      .single();

    const fields =
      (version?.fields_schema as DynamicFormField[] | undefined) ?? [];
    const body = (await request.json()) as Record<string, unknown>;

    // Server-side validation against active form schema
    for (const field of fields) {
      if (!field.enabled) continue;
      if (
        field.type === "section_heading" ||
        field.type === "description"
      ) {
        continue;
      }
      const val = body[field.key];
      if (field.required) {
        if (
          val === undefined ||
          val === null ||
          val === "" ||
          val === false
        ) {
          return NextResponse.json(
            { error: `Vui lòng điền/xác nhận mục: ${field.label}` },
            { status: 400 }
          );
        }
      }
    }

    const fullName = String(body.full_name ?? body.fullName ?? "Khách tham dự").trim();
    const phone = String(body.phone ?? "").trim();
    const email = body.email ? String(body.email).trim() : null;

    // Duplicate check
    if (form.dedupe_rule !== "none" && (phone || email)) {
      let dupQuery = admin
        .from("registrations")
        .select("id")
        .eq("form_id", form.id)
        .is("deleted_at", null);

      if (form.dedupe_rule === "phone" && phone) {
        dupQuery = dupQuery.eq("phone", phone);
      } else if (form.dedupe_rule === "email" && email) {
        dupQuery = dupQuery.eq("email", email);
      } else if (phone) {
        dupQuery = dupQuery.eq("phone", phone);
      }

      const { data: dup } = await dupQuery.limit(1);
      if (dup && dup.length > 0) {
        return NextResponse.json(
          { error: "Thông tin này đã được đăng ký trước đó cho chương trình." },
          { status: 409 }
        );
      }
    }

    // Capacity check
    let nextStatus: "pending" | "confirmed" | "waitlisted" = form.auto_confirm
      ? "confirmed"
      : "pending";

    if (form.max_registrations) {
      const { count } = await admin
        .from("registrations")
        .select("id", { count: "exact", head: true })
        .eq("form_id", form.id)
        .is("deleted_at", null)
        .in("status", ["pending", "confirmed"]);

      if ((count ?? 0) >= form.max_registrations) {
        if (form.enable_waitlist) {
          nextStatus = "waitlisted";
        } else {
          return NextResponse.json(
            { error: form.full_message },
            { status: 409 }
          );
        }
      }
    }

    const registrationCode = `VFF27-REG-${randomBytes(3)
      .toString("hex")
      .toUpperCase()}`;

    const { data: reg, error: regErr } = await admin
      .from("registrations")
      .insert({
        registration_code: registrationCode,
        form_id: form.id,
        form_version_id: version?.id ?? null,
        registration_type_code: slug,
        full_name: fullName,
        phone: phone || "N/A",
        email,
        attendee_count: Number(body.attendee_count ?? 1) || 1,
        notes: String(body.notes ?? ""),
        source: "dynamic_form",
        form_data: body,
        status: nextStatus,
      })
      .select("id, registration_code, status")
      .single();

    if (regErr || !reg) {
      return NextResponse.json(
        { error: "Không thể lưu đăng ký. Vui lòng thử lại." },
        { status: 500 }
      );
    }

    let issuedTicket: { ticketCode: string; qrToken: string } | null = null;
    if (nextStatus === "confirmed" && form.issue_qr_ticket) {
      const ticketCode = `VFF27-TK-${randomBytes(4)
        .toString("hex")
        .toUpperCase()}`;
      const qrToken = signTicketToken(ticketCode);
      await admin.from("event_tickets").insert({
        registration_id: reg.id,
        ticket_code: ticketCode,
        qr_token: qrToken,
        ticket_type_label: form.title,
        holder_name: fullName,
        status: "issued",
      });
      issuedTicket = { ticketCode, qrToken };
    }

    return NextResponse.json(
      {
        ok: true,
        registrationCode: reg.registration_code,
        status: reg.status,
        message: form.success_message,
        ticket: issuedTicket,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: "Yêu cầu không hợp lệ." }, { status: 400 });
  }
}
