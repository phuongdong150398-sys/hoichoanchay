export const SITE_CONFIG = {
  brand: "GENKAN VEGAN",
  eventName: "VEGAN FOOD FAIR 2027",
  vietnameseTitle: "HỘI CHỢ ẨM THỰC THUẦN CHAY",
  fullTitle: "HỘI CHỢ ẨM THỰC THUẦN CHAY — VEGAN FOOD FAIR 2027",
  theme: "Khởi đầu xanh – Lan tỏa yêu thương",
  mainMessage: "Hòa bình bắt đầu từ những lựa chọn xanh.",
  slogan: "Ăn thuần chay – Tạo hòa bình",
  closingMessage: "Hòa bình bắt đầu từ những lựa chọn xanh.",
  organizer: "Công ty TNHH TM&DV Genkan Vegan",
  coOrganizer: "Thiện Nguyện Vegan Group",
  productionUrl: "https://hoichoamthuc.vercel.app",
  facebookPageUrl: "https://www.facebook.com/Hoichoamthucthuanchay/",
  dateRangeLabel: "31/12/2026 – 02/01/2027",
  openingIso: "2026-12-31T08:00:00+07:00",
  closingIso: "2027-01-02T22:00:00+07:00",
  exhibitorCutoffIso: "2026-12-27T23:59:59+07:00",
  exhibitorCutoffLabel: "27/12/2026",
  timezone: "Asia/Ho_Chi_Minh",
  scale: {
    days: 3,
    booths: 30,
    buffetLabel: "Hơn 40 món",
    activities: 7,
  },
  venue: {
    name: "Bảo tàng Quảng Trị",
    address: "08 Hùng Vương, phường Đồng Hới, tỉnh Quảng Trị, Việt Nam",
    shortAddress:
      "Bảo tàng Quảng Trị – 08 Hùng Vương, phường Đồng Hới, tỉnh Quảng Trị",
    isProvisional: false,
    provisionalNote:
      "Bảo tàng Quảng Trị – 08 Hùng Vương, phường Đồng Hới, tỉnh Quảng Trị, Việt Nam",
    mapsQueryUrl:
      "https://www.google.com/maps/search/?api=1&query=B%E1%BA%A3o+t%C3%A0ng+Qu%E1%BA%A3ng+Tr%E1%BB%8B,+08+H%C3%B9ng+V%C6%B0%C6%A1ng,+%C4%90%E1%BB%93ng+H%E1%BB%9Bi",
  },
  admission:
    "Hội chợ vào cửa tự do (không bao gồm vé Đại tiệc Buffet Thuần chay hơn 40 món).",
  contact: {
    hotlines: ["0989 631 186", "0773 665 656"],
    email: "lehoiamthucthuanchay@gmail.com",
    fanpageName: "Lễ Hội Ẩm Thực Thuần Chay – Vegan Food Fair",
  },
  navLinks: [
    { label: "Trang chủ", href: "/" },
    { label: "Giới thiệu", href: "/#gioi-thieu" },
    { label: "Chương trình", href: "/lich-trinh" },
    { label: "Gian hàng", href: "/gian-hang" },
    { label: "Buffet", href: "/buffet-thuan-chay" },
    { label: "Tin tức", href: "/tin-tuc" },
    { label: "Liên hệ", href: "/contact" },
  ],
  ctaLinks: {
    schedule: {
      label: "Khám phá chương trình",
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
    venueMap: {
      label: "Xem sơ đồ hội chợ",
      href: "/so-do-hoi-cho",
    },
    boothMap: {
      label: "Xem sơ đồ hội chợ",
      href: "/so-do-hoi-cho",
    },
    exhibitors: {
      label: "Danh sách gian hàng",
      href: "/gian-hang",
    },
    exhibitor: {
      label: "Danh sách gian hàng",
      href: "/gian-hang",
    },
    visitor: {
      label: "Đăng ký tham gia",
      href: "/register/visitor",
    },
  },
} as const;
