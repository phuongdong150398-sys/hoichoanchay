import { createHmac, timingSafeEqual } from "crypto";

function getQrSecret(): string {
  return (
    process.env.QR_SIGNING_SECRET ||
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    "dev-only-qr-secret-change-in-production"
  );
}

export function signTicketToken(ticketCode: string): string {
  const sig = createHmac("sha256", getQrSecret())
    .update(ticketCode)
    .digest("hex")
    .slice(0, 24);
  return `${ticketCode}.${sig}`;
}

export function verifyTicketToken(token: string): {
  valid: boolean;
  ticketCode: string | null;
} {
  const parts = token.trim().split(".");
  if (parts.length !== 2) {
    return { valid: false, ticketCode: null };
  }
  const [ticketCode, providedSig] = parts;
  if (!ticketCode || !providedSig) {
    return { valid: false, ticketCode: null };
  }

  const expectedSig = createHmac("sha256", getQrSecret())
    .update(ticketCode)
    .digest("hex")
    .slice(0, 24);

  const a = Buffer.from(providedSig, "utf8");
  const b = Buffer.from(expectedSig, "utf8");
  if (a.length !== b.length || !timingSafeEqual(a, b)) {
    return { valid: false, ticketCode: null };
  }

  return { valid: true, ticketCode };
}
