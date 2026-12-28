export const AVATAR_CAMPAIGN = {
  title: "THAY AVATAR – LAN TỎA YÊU THƯƠNG",
  description:
    "Cùng thay ảnh đại diện với khung hình chính thức của VEGAN FOOD FAIR 2027, lan tỏa tinh thần sống xanh, kết nối cộng đồng và gửi gắm thông điệp hòa bình đến mọi người.",
  ctaLabel: "TẠO AVATAR NGAY",
  secondaryLabel: "Hướng dẫn tạo Avatar",
  /**
   * Đường dẫn đầy đủ trên Khunghinh.net do Ban Tổ chức cung cấp.
   */
  khunghinhUrl: "https://khunghinh.net/p/hoichoamthucthuanchay" as string | null,
  /**
   * Ảnh khung Avatar chính thức tải từ Khunghinh.net.
   */
  frameImageSrc: "/images/branding/avatar-frame-khunghinh.png" as string | null,
  frameImageAlt:
    "Khung ảnh đại diện chính thức Hội chợ Ẩm thực Thuần chay — Vegan Food Fair 2027",
  steps: [
    "Nhấn Tạo Avatar ngay.",
    "Chọn ảnh cá nhân trên công cụ tạo khung hình.",
    "Điều chỉnh vị trí ảnh.",
    "Tải ảnh về hoặc chia sẻ theo hướng dẫn của công cụ.",
  ],
  pendingStatusNote:
    "Chiến dịch đang chờ Ban Tổ chức cung cấp đường dẫn khung hình chính thức trên Khunghinh.net và ảnh mẫu khung Avatar.",
} as const;
