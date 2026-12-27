export const BUFFET_PROMO_CONFIG = {
  id: "mua-5-tang-1-2026",
  enabled: true,
  title: "ƯU ĐÃI ĐẶC BIỆT — MUA 5 TẶNG 1",
  shortBannerText: "Ưu đãi Buffet: Mua 5 tặng 1 – Đến 30/12/2026.",
  ctaLabel: "Xem ưu đãi",
  ctaHref: "/dat-ve#uu-dai",
  deadlineLabel: "Đến hết ngày 30/12/2026",
  endsAtIso: "2026-12-30T23:59:59+07:00",
  summary:
    "Chương trình ưu đãi Mua 5 tặng 1 dành cho Đại tiệc Buffet Thuần chay hơn 40 món áp dụng đến hết ngày 30/12/2026.",
  termsNotice:
    "Điều kiện áp dụng chi tiết (loại vé áp dụng, cộng dồn người lớn/trẻ em, vé tặng kèm và số lần áp dụng) đang được Ban Tổ chức xác nhận. Vui lòng liên hệ trực tiếp Hotline để được tư vấn và giữ ưu đãi trước 30/12/2026.",
  sourceUrl: "https://www.facebook.com/photo.php?fbid=1731347369005558",
} as const;

export function isPromoActive(nowMs = Date.now()): boolean {
  if (!BUFFET_PROMO_CONFIG.enabled) return false;
  return nowMs < new Date(BUFFET_PROMO_CONFIG.endsAtIso).getTime();
}
