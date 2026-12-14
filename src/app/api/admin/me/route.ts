import { NextResponse } from "next/server";
import { getStaffSession } from "@/lib/permissions/rbac";

export async function GET() {
  const session = await getStaffSession();
  if (!session) {
    return NextResponse.json({ ok: false }, { status: 403 });
  }
  return NextResponse.json({ ok: true, roles: session.roles });
}
