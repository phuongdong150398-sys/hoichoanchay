export interface BankOption {
  id: string;
  name: string;
}

export const VIETQR_BANKS: BankOption[] = [
  { id: "MB", name: "MB Bank (Ngân hàng TMCP Quân Đội)" },
  { id: "VCB", name: "Vietcombank" },
  { id: "TCB", name: "Techcombank" },
  { id: "BIDV", name: "BIDV" },
  { id: "ICB", name: "VietinBank" },
  { id: "ACB", name: "ACB" },
  { id: "VPB", name: "VPBank" },
  { id: "TPB", name: "TPBank" },
  { id: "STB", name: "Sacombank" },
  { id: "VIB", name: "VIB" },
  { id: "MSB", name: "MSB" },
  { id: "SHB", name: "SHB" },
];

export interface BuffetPaymentConfig {
  mode: "manual_bank" | "gateway";
  is_configured: boolean;
  bank_id: string;
  bank_name: string;
  account_number: string;
  account_name: string;
  buffet_max_capacity: number | null;
}

export const DEFAULT_PAYMENT_CONFIG: BuffetPaymentConfig = {
  mode: "manual_bank",
  is_configured: true,
  bank_id: "MB",
  bank_name: "MB Bank (Ngân hàng TMCP Quân Đội)",
  account_number: "1736668888173",
  account_name: "NGUYEN PHUONG DONG",
  buffet_max_capacity: 400,
};

export function normalizePaymentConfig(
  raw: Record<string, unknown> | null | undefined
): BuffetPaymentConfig {
  if (!raw) return DEFAULT_PAYMENT_CONFIG;
  return {
    mode: raw.mode === "gateway" ? "gateway" : "manual_bank",
    is_configured: Boolean(raw.is_configured ?? true),
    bank_id: String(raw.bank_id || DEFAULT_PAYMENT_CONFIG.bank_id),
    bank_name: String(raw.bank_name || DEFAULT_PAYMENT_CONFIG.bank_name),
    account_number: String(
      raw.account_number || DEFAULT_PAYMENT_CONFIG.account_number
    ),
    account_name: String(
      raw.account_name || DEFAULT_PAYMENT_CONFIG.account_name
    ),
    buffet_max_capacity:
      typeof raw.buffet_max_capacity === "number" && raw.buffet_max_capacity > 0
        ? raw.buffet_max_capacity
        : DEFAULT_PAYMENT_CONFIG.buffet_max_capacity,
  };
}

export function buildVietQrUrl(params: {
  bankId: string;
  accountNumber: string;
  accountName: string;
  amountVnd: number;
  addInfo: string;
}): string {
  const query = new URLSearchParams({
    amount: String(Math.max(0, Math.round(params.amountVnd))),
    addInfo: params.addInfo,
    accountName: params.accountName,
  });
  return `https://img.vietqr.io/image/${encodeURIComponent(
    params.bankId
  )}-${encodeURIComponent(params.accountNumber)}-compact2.png?${query.toString()}`;
}

export function normalizePhone(phone: string): string {
  const digits = phone.replace(/[^0-9]/g, "");
  if (digits.startsWith("84") && digits.length >= 10) {
    return "0" + digits.slice(2);
  }
  return digits;
}
