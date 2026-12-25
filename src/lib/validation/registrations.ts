import { z } from "zod";

const vietnamPhoneRegex = /^(0|\+84)[0-9]{8,10}$/;

export const exhibitorRegistrationSchema = z.object({
  businessName: z
    .string()
    .trim()
    .min(2, "Vui lòng nhập tên doanh nghiệp hoặc thương hiệu"),
  representativeName: z
    .string()
    .trim()
    .min(2, "Vui lòng nhập tên người đại diện"),
  phone: z
    .string()
    .trim()
    .regex(vietnamPhoneRegex, "Số điện thoại không hợp lệ (VD: 0989631186)"),
  email: z.string().trim().email("Địa chỉ email không hợp lệ"),
  productCategory: z
    .string()
    .trim()
    .min(2, "Vui lòng chọn hoặc nhập danh mục sản phẩm"),
  boothCount: z.coerce
    .number()
    .int()
    .min(1, "Số lượng gian hàng tối thiểu là 1")
    .max(10, "Tối đa 10 gian hàng cho mỗi lần đăng ký"),
  requestedBoothCode: z.string().trim().max(20).optional().default(""),
  supportRequirements: z.string().trim().max(500).optional().default(""),
  notes: z.string().trim().max(1000).optional().default(""),
  privacyConsent: z.literal(true, {
    errorMap: () => ({
      message: "Bạn cần đồng ý với chính sách bảo mật thông tin để tiếp tục",
    }),
  }),
});

export type ExhibitorRegistrationInput = z.infer<
  typeof exhibitorRegistrationSchema
>;

export const buffetOrderSchema = z
  .object({
    fullName: z.string().trim().min(2, "Vui lòng nhập họ và tên"),
    phone: z
      .string()
      .trim()
      .regex(vietnamPhoneRegex, "Số điện thoại không hợp lệ"),
    email: z
      .string()
      .trim()
      .email("Email không hợp lệ")
      .optional()
      .or(z.literal("")),
    adultQuantity: z.coerce.number().int().min(0).max(50),
    childQuantity: z.coerce.number().int().min(0).max(50),
    notes: z.string().trim().max(500).optional().default(""),
    privacyConsent: z.literal(true, {
      errorMap: () => ({
        message: "Bạn cần đồng ý với chính sách bảo mật thông tin",
      }),
    }),
  })
  .refine((data) => data.adultQuantity + data.childQuantity >= 1, {
    message: "Vui lòng chọn ít nhất 1 vé (người lớn hoặc trẻ em)",
    path: ["adultQuantity"],
  });

export type BuffetOrderInput = z.infer<typeof buffetOrderSchema>;

export const runnerRegistrationSchema = z.object({
  fullName: z.string().trim().min(2, "Vui lòng nhập họ và tên"),
  birthYear: z.coerce
    .number()
    .int()
    .min(1930, "Năm sinh không hợp lệ")
    .max(2022, "Năm sinh không hợp lệ"),
  phone: z
    .string()
    .trim()
    .regex(vietnamPhoneRegex, "Số điện thoại không hợp lệ"),
  organization: z.string().trim().max(150).optional().default(""),
  distance: z.string().trim().min(1, "Vui lòng chọn cự ly"),
  shirtSize: z.string().trim().optional().default(""),
  emergencyContactName: z
    .string()
    .trim()
    .min(2, "Vui lòng nhập tên người liên hệ khẩn cấp"),
  emergencyContactPhone: z
    .string()
    .trim()
    .regex(vietnamPhoneRegex, "Số điện thoại khẩn cấp không hợp lệ"),
  acceptedRules: z.literal(true, {
    errorMap: () => ({
      message: "Bạn cần xác nhận đồng ý điều lệ và điều kiện tham gia",
    }),
  }),
  guardianConsent: z.boolean().default(false),
  privacyConsent: z.literal(true, {
    errorMap: () => ({
      message: "Bạn cần đồng ý với chính sách bảo mật thông tin",
    }),
  }),
});

export type RunnerRegistrationInput = z.infer<typeof runnerRegistrationSchema>;

export const visitorRegistrationSchema = z.object({
  fullName: z.string().trim().min(2, "Vui lòng nhập họ và tên"),
  phone: z
    .string()
    .trim()
    .regex(vietnamPhoneRegex, "Số điện thoại không hợp lệ"),
  email: z
    .string()
    .trim()
    .email("Email không hợp lệ")
    .optional()
    .or(z.literal("")),
  attendanceDate: z.enum(["2026-12-31", "2027-01-01", "2027-01-02"]),
  attendeeCount: z.coerce.number().int().min(1).max(20).default(1),
  notes: z.string().trim().max(500).optional().default(""),
  privacyConsent: z.literal(true, {
    errorMap: () => ({
      message: "Bạn cần đồng ý với chính sách bảo mật thông tin",
    }),
  }),
});

export type VisitorRegistrationInput = z.infer<
  typeof visitorRegistrationSchema
>;
