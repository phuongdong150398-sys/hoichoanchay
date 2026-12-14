import { describe, it, expect } from "vitest";
import { signTicketToken, verifyTicketToken } from "@/lib/qr/token";

describe("QR Ticket Token Signing & Tamper Detection", () => {
  it("verifies a validly signed ticket token", () => {
    const token = signTicketToken("VFF-T-1234ABCD");
    const result = verifyTicketToken(token);
    expect(result.valid).toBe(true);
    expect(result.ticketCode).toBe("VFF-T-1234ABCD");
  });

  it("rejects a tampered ticket code", () => {
    const token = signTicketToken("VFF-T-1234ABCD");
    const [, sig] = token.split(".");
    const tampered = `VFF-T-9999XXXX.${sig}`;
    const result = verifyTicketToken(tampered);
    expect(result.valid).toBe(false);
    expect(result.ticketCode).toBeNull();
  });

  it("rejects a tampered signature or malformed token", () => {
    expect(verifyTicketToken("VFF-T-1234ABCD.000000000000000000000000").valid).toBe(false);
    expect(verifyTicketToken("invalid-token-without-dot").valid).toBe(false);
  });
});
