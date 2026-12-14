export type StaffRole =
  | "admin"
  | "content_editor"
  | "registration_manager"
  | "payment_manager"
  | "checkin_staff";

export interface StaffSession {
  userId: string;
  email: string;
  fullName: string;
  roles: StaffRole[];
}

export const ROLE_LABELS: Record<StaffRole, string> = {
  admin: "Quản trị viên hệ thống",
  content_editor: "Biên tập nội dung",
  registration_manager: "Quản lý đăng ký",
  payment_manager: "Quản lý thanh toán & vé",
  checkin_staff: "Nhân sự Check-in QR",
};

export function hasAnyRole(
  userRoles: StaffRole[],
  allowedRoles: StaffRole[]
): boolean {
  if (userRoles.includes("admin")) return true;
  return userRoles.some((role) => allowedRoles.includes(role));
}
