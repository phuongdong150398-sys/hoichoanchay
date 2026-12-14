import { NextRequest, NextResponse } from "next/server";
import ExcelJS from "exceljs";
import { getStaffSession, hasAnyRole } from "@/lib/permissions/rbac";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const session = await getStaffSession();
  if (!session || !hasAnyRole(session.roles, ["admin", "registration_manager"])) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const type = request.nextUrl.searchParams.get("type");
  if (
    type !== "exhibitors" &&
    type !== "runners" &&
    type !== "registrations"
  ) {
    return NextResponse.json({ error: "Invalid export type" }, { status: 400 });
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json(
      { error: "Supabase chưa được cấu hình" },
      { status: 503 }
    );
  }

  const workbook = new ExcelJS.Workbook();
  workbook.creator = "GENKAN VEGAN — VEGAN FOOD FAIR 2027";
  workbook.created = new Date();

  if (type === "exhibitors") {
    const sheet = workbook.addWorksheet("Gian hang");
    sheet.columns = [
      { header: "Doanh nghiệp", key: "business_name", width: 28 },
      { header: "Người đại diện", key: "representative_name", width: 22 },
      { header: "Điện thoại", key: "phone", width: 16 },
      { header: "Email", key: "email", width: 26 },
      { header: "Danh mục", key: "product_category", width: 24 },
      { header: "Số gian hàng", key: "booth_count", width: 14 },
      { header: "Trạng thái", key: "status", width: 16 },
      { header: "Ngày gửi", key: "created_at", width: 22 },
    ];

    const { data } = await supabase
      .from("exhibitors")
      .select("*")
      .order("created_at", { ascending: false });

    for (const row of data ?? []) {
      sheet.addRow(row);
    }
  } else if (type === "registrations") {
    const sheet = workbook.addWorksheet("Ho so dang ky");
    sheet.columns = [
      { header: "Mã đăng ký", key: "registration_code", width: 20 },
      { header: "Họ tên", key: "full_name", width: 24 },
      { header: "Điện thoại", key: "phone", width: 16 },
      { header: "Email", key: "email", width: 24 },
      { header: "Loại đăng ký", key: "registration_type_code", width: 18 },
      { header: "Số lượng", key: "attendee_count", width: 10 },
      { header: "Trạng thái", key: "status", width: 14 },
      { header: "Ngày đăng ký", key: "created_at", width: 22 },
    ];

    const { data } = await supabase
      .from("registrations")
      .select("*")
      .is("deleted_at", null)
      .order("created_at", { ascending: false });

    for (const row of data ?? []) {
      sheet.addRow(row);
    }
  } else {
    const sheet = workbook.addWorksheet("Yoga Cong Dong");
    sheet.columns = [
      { header: "Họ tên", key: "full_name", width: 24 },
      { header: "Năm sinh", key: "birth_year", width: 12 },
      { header: "Điện thoại", key: "phone", width: 16 },
      { header: "Đơn vị/CLB", key: "organization", width: 22 },
      { header: "Cự ly", key: "distance", width: 14 },
      { header: "Size áo", key: "shirt_size", width: 12 },
      { header: "Liên hệ khẩn cấp", key: "emergency_contact_name", width: 22 },
      { header: "SĐT khẩn cấp", key: "emergency_contact_phone", width: 16 },
      { header: "Trạng thái", key: "status", width: 14 },
    ];

    const { data } = await supabase
      .from("runners")
      .select("*")
      .order("created_at", { ascending: false });

    for (const row of data ?? []) {
      sheet.addRow(row);
    }
  }

  const buffer = await workbook.xlsx.writeBuffer();
  return new NextResponse(buffer, {
    status: 200,
    headers: {
      "Content-Type":
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition": `attachment; filename="vff2027-${type}.xlsx"`,
    },
  });
}
