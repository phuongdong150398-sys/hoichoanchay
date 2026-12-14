import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getStaffSession, hasAnyRole } from "@/lib/permissions/rbac";
import { verifyTicketToken } from "@/lib/qr/token";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const checkinBodySchema = z.object({
  input: z.string().trim().min(3, "Vui lòng nhập hoặc quét mã vé"),
  mode: z.enum(["qr", "manual"]).default("qr"),
  checkinDate: z.string().optional(),
  activitySlug: z.string().optional(),
});

export async function POST(request: NextRequest) {
  const session = await getStaffSession();
  if (!session || !hasAnyRole(session.roles, ["admin", "checkin_staff"])) {
    return NextResponse.json(
      { ok: false, result: "unauthorized", message: "Không có quyền check-in" },
      { status: 403 }
    );
  }

  const body: unknown = await request.json().catch(() => null);
  const parsed = checkinBodySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, result: "invalid_input", message: "Mã vé không hợp lệ" },
      { status: 400 }
    );
  }

  let ticketCode = parsed.data.input;
  if (parsed.data.mode === "qr" && ticketCode.includes(".")) {
    const verified = verifyTicketToken(ticketCode);
    if (!verified.valid || !verified.ticketCode) {
      return NextResponse.json(
        {
          ok: false,
          result: "invalid_signature",
          message: "Chữ ký mã QR không hợp lệ hoặc bị giả mạo",
        },
        { status: 400 }
      );
    }
    ticketCode = verified.ticketCode;
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json(
      { ok: false, result: "unavailable", message: "Chưa kết nối Supabase" },
      { status: 503 }
    );
  }

  // Support both unified event_tickets (VFF27-TK-...) and buffet_tickets (VFF-T-...)
  const isEventTicket = ticketCode.startsWith("VFF27-TK-");
  const { data, error } = isEventTicket
    ? await supabase.rpc("verify_and_checkin_event_ticket", {
        p_ticket_code: ticketCode,
        p_staff_id: session.userId,
        p_checkin_date:
          parsed.data.checkinDate || new Date().toISOString().slice(0, 10),
        p_activity_slug: parsed.data.activitySlug || null,
      })
    : await supabase.rpc("checkin_buffet_ticket", {
        p_ticket_code: ticketCode,
        p_staff_id: session.userId,
      });

  if (error) {
    return NextResponse.json(
      {
        ok: false,
        result: "server_error",
        message: "Lỗi kiểm tra vé trên máy chủ",
      },
      { status: 500 }
    );
  }

  return NextResponse.json(data);
}
