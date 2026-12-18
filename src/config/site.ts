export const SITE_CONFIG = {
  brand: "GENKAN VEGAN",
  eventName: "VEGAN FOOD FAIR 2027",
  fullTitle: "GENKAN VEGAN — VEGAN FOOD FAIR 2027",
  theme: "Khởi đầu xanh – Lan tỏa yêu thương",
  slogan: "Ẩm thực xanh – Kết nối yêu thương",
  closingMessage: "Hòa bình bắt đầu từ những lựa chọn xanh.",
  organizer: "Công ty TNHH TM&DV Genkan Vegan",
  dateRangeLabel: "31/12/2026 – 02/01/2027",
  openingIso: "2026-12-31T08:00:00+07:00",
  closingIso: "2027-01-02T22:00:00+07:00",
  timezone: "Asia/Ho_Chi_Minh",
  venue: {
    name: "Bảo tàng Quảng Trị",
    address: "Đường Quang Trung, Quảng Trị, Việt Nam",
    isProvisional: true,
    provisionalNote:
      "Khu vực Bảo tàng Quảng Trị, đường Quang Trung (đang hoàn thiện xác nhận chi tiết từ Ban Tổ chức)",
    mapsQueryUrl:
      "https://www.google.com/maps/search/?api=1&query=B%E1%BA%A3o+t%C3%A0ng+Qu%E1%BA%A3ng+Tr%E1%BB%8B+%C4%91%C6%B0%E1%BB%9Dng+Quang+Trung",
  },
  admission: "Vào cửa tự do (không bao gồm vé buffet và dịch vụ có thu phí).",
  contact: {
    hotlines: ["0984 283 607", "0989 631 186"],
    email: "lehoiamthucthuanchay@gmail.com",
    fanpageName: "Lễ Hội Ẩm Thực Thuần Chay – Vegan Food Fair",
  },
  navLinks: [
    { label: "Giới thiệu", href: "/#gioi-thieu" },
    { label: "Hoạt động", href: "/activities" },
    { label: "Lịch trình", href: "/lich-trinh" },
    { label: "Sơ đồ gian hàng", href: "/so-do-gian-hang" },
    { label: "Gian hàng", href: "/exhibitors" },
    { label: "Thư viện", href: "/gallery" },
    { label: "Liên hệ", href: "/contact" },
  ],
  ctaLinks: {
    exhibitor: {
      label: "ĐĂNG KÝ GIAN HÀNG",
      href: "/register/exhibitor",
    },
    buffet: {
      label: "ĐĂNG KÝ BUFFET 40 MÓN",
      href: "/dang-ky/buffet-40-mon",
    },
    visitor: {
      label: "ĐĂNG KÝ THAM GIA",
      href: "/register/visitor",
    },
    schedule: {
      label: "KHÁM PHÁ LỊCH TRÌNH",
      href: "/lich-trinh",
    },
    boothMap: {
      label: "XEM SƠ ĐỒ GIAN HÀNG",
      href: "/so-do-gian-hang",
    },
    run: {
      label: "ĐĂNG KÝ YOGA CỘNG ĐỒNG",
      href: "/register/run",
    },
  },
} as const;
