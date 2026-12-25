export const SITE_CONFIG = {
  brand: "GENKAN VEGAN",
  eventName: "VEGAN FOOD FAIR 2027",
  vietnameseTitle: "HỘI CHỢ ẨM THỰC THUẦN CHAY",
  fullTitle: "HỘI CHỢ ẨM THỰC THUẦN CHAY — VEGAN FOOD FAIR 2027",
  theme: "Khởi đầu xanh – Lan tỏa yêu thương",
  slogan: "Ăn Thuần Chay – Tạo Hòa Bình",
  closingMessage: "Ăn Thuần Chay – Tạo Hòa Bình.",
  organizer: "Công ty TNHH TM&DV Genkan Vegan",
  dateRangeLabel: "31/12/2026 – 02/01/2027",
  openingIso: "2026-12-31T08:00:00+07:00",
  closingIso: "2027-01-02T22:00:00+07:00",
  timezone: "Asia/Ho_Chi_Minh",
  venue: {
    name: "Bảo tàng Quảng Trị",
    address: "08 Hùng Vương, Đồng Hới, Quảng Trị",
    shortAddress: "Bảo tàng Quảng Trị – 08 Hùng Vương, Đồng Hới",
    isProvisional: false,
    provisionalNote:
      "Bảo tàng Quảng Trị – 08 Hùng Vương, Đồng Hới, Quảng Trị",
    mapsQueryUrl:
      "https://www.google.com/maps/search/?api=1&query=B%E1%BA%A3o+t%C3%A0ng+Qu%E1%BA%A3ng+Tr%E1%BB%8B,+08+H%C3%B9ng+V%C6%B0%C6%A1ng,+%C4%90%E1%BB%93ng+H%E1%BB%9Bi",
  },
  admission:
    "Hội chợ vào cửa tự do (không bao gồm vé Đại tiệc Buffet Thuần chay 40 món).",
  contact: {
    hotlines: ["0989 631 186", "0773 665 656"],
    email: "lehoiamthucthuanchay@gmail.com",
    fanpageName: "Lễ Hội Ẩm Thực Thuần Chay – Vegan Food Fair",
  },
  navLinks: [
    { label: "Giới thiệu", href: "/#gioi-thieu" },
    { label: "Chương trình", href: "/lich-trinh" },
    { label: "Buffet 40 món", href: "/buffet-thuan-chay" },
    { label: "Đặt vé", href: "/dat-ve" },
    { label: "Sơ đồ gian hàng", href: "/so-do-gian-hang" },
    { label: "Thư viện", href: "/gallery" },
    { label: "Liên hệ", href: "/contact" },
  ],
  ctaLinks: {
    schedule: {
      label: "Xem chương trình",
      href: "/lich-trinh",
    },
    buffet: {
      label: "Đặt vé Buffet",
      href: "/dat-ve",
    },
    buffetMenu: {
      label: "Khám phá thực đơn",
      href: "/buffet-thuan-chay",
    },
    exhibitor: {
      label: "Đăng ký gian hàng",
      href: "/register/exhibitor",
    },
    visitor: {
      label: "Đăng ký tham gia",
      href: "/register/visitor",
    },
    boothMap: {
      label: "Xem sơ đồ gian hàng",
      href: "/so-do-gian-hang",
    },
  },
} as const;
