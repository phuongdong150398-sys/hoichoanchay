import { describe, it, expect } from "vitest";
import {
  exhibitorRegistrationSchema,
  buffetOrderSchema,
  runnerRegistrationSchema,
} from "@/lib/validation/registrations";

describe("Registration Zod Schemas", () => {
  it("accepts valid exhibitor registration", () => {
    const res = exhibitorRegistrationSchema.safeParse({
      businessName: "Bếp Chay Quảng Trị",
      representativeName: "Nguyễn Văn An",
      phone: "0984283607",
      email: "an@bepchay.vn",
      productCategory: "Ẩm thực thuần chay",
      boothCount: 2,
      privacyConsent: true,
    });
    expect(res.success).toBe(true);
  });

  it("rejects exhibitor without privacyConsent or invalid phone", () => {
    const res = exhibitorRegistrationSchema.safeParse({
      businessName: "Bếp Chay",
      representativeName: "An",
      phone: "123",
      email: "bad-email",
      productCategory: "Ẩm thực",
      boothCount: 1,
      privacyConsent: false,
    });
    expect(res.success).toBe(false);
  });

  it("rejects buffet order with 0 total tickets", () => {
    const res = buffetOrderSchema.safeParse({
      fullName: "Trần Thị Bình",
      phone: "0989631186",
      adultQuantity: 0,
      childQuantity: 0,
      privacyConsent: true,
    });
    expect(res.success).toBe(false);
  });

  it("accepts valid buffet order with at least 1 ticket", () => {
    const res = buffetOrderSchema.safeParse({
      fullName: "Trần Thị Bình",
      phone: "0989631186",
      adultQuantity: 2,
      childQuantity: 1,
      privacyConsent: true,
    });
    expect(res.success).toBe(true);
  });

  it("validates runner registration fields", () => {
    const res = runnerRegistrationSchema.safeParse({
      fullName: "Lê Minh",
      birthYear: 1995,
      phone: "0912345678",
      distance: "5km",
      emergencyContactName: "Lê Hoa",
      emergencyContactPhone: "0987654321",
      acceptedRules: true,
      guardianConsent: false,
      privacyConsent: true,
    });
    expect(res.success).toBe(true);
  });
});
