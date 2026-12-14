import { describe, it, expect } from "vitest";
import {
  buildVietQrUrl,
  normalizePaymentConfig,
  normalizePhone,
} from "@/lib/payments/vietqr";

describe("VietQR & Buffet Payment Config Helpers", () => {
  it("builds valid VietQR image URL with amount and order code", () => {
    const url = buildVietQrUrl({
      bankId: "MB",
      accountNumber: "1736668888173",
      accountName: "NGUYEN PHUONG DONG",
      amountVnd: 798000,
      addInfo: "VFF27-AB12CD",
    });
    expect(url).toContain("https://img.vietqr.io/image/MB-1736668888173-compact2.png");
    expect(url).toContain("amount=798000");
    expect(url).toContain("addInfo=VFF27-AB12CD");
  });

  it("normalizes Vietnamese phone numbers consistently", () => {
    expect(normalizePhone("+84 984 283 607")).toBe("0984283607");
    expect(normalizePhone("0984-283-607")).toBe("0984283607");
  });

  it("falls back cleanly to default MB Bank config when null", () => {
    const cfg = normalizePaymentConfig(null);
    expect(cfg.bank_id).toBe("MB");
    expect(cfg.account_number).toBe("1736668888173");
    expect(cfg.account_name).toBe("NGUYEN PHUONG DONG");
  });
});
