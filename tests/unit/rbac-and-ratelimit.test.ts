import { describe, it, expect } from "vitest";
import { hasAnyRole } from "@/lib/permissions/rbac";
import { checkRateLimit } from "@/lib/security/rate-limit";

describe("RBAC Least-Privilege Checks", () => {
  it("denies content_editor access to payment and user management", () => {
    expect(hasAnyRole(["content_editor"], ["payment_manager"])).toBe(false);
    expect(hasAnyRole(["content_editor"], ["admin"])).toBe(false);
    expect(hasAnyRole(["content_editor"], ["content_editor"])).toBe(true);
  });

  it("allows admin across all staff scopes", () => {
    expect(hasAnyRole(["admin"], ["payment_manager"])).toBe(true);
    expect(hasAnyRole(["admin"], ["checkin_staff"])).toBe(true);
  });

  it("restricts checkin_staff to check-in scope", () => {
    expect(hasAnyRole(["checkin_staff"], ["checkin_staff"])).toBe(true);
    expect(hasAnyRole(["checkin_staff"], ["registration_manager"])).toBe(false);
  });
});

describe("Public Form Rate Limiter", () => {
  it("blocks requests exceeding the window limit", () => {
    const key = `test-ip-${Date.now()}`;
    expect(checkRateLimit(key, 2, 60_000).allowed).toBe(true);
    expect(checkRateLimit(key, 2, 60_000).allowed).toBe(true);
    expect(checkRateLimit(key, 2, 60_000).allowed).toBe(false);
  });
});
