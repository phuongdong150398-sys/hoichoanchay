export interface BuffetMenuItem {
  number: number;
  name: string;
}

export interface BuffetMenuCategory {
  id: "khai-vi" | "mon-chinh" | "mon-nuoc" | "nuoc-uong" | "trang-mieng";
  label: string;
  countLabel: string;
  items: BuffetMenuItem[];
}

export const OFFICIAL_BUFFET_INFO = {
  title: "Đại tiệc Buffet Thuần chay 40 món – Vegan Food Fair 2027",
  shortTitle: "Đại tiệc Buffet Thuần chay 40 món",
  timeLabel: "16h00 – 20h00, Thứ Bảy, 02/01/2027",
  venueLabel: "Bảo tàng Quảng Trị – 08 Hùng Vương, Đồng Hới",
  slogan: "Ăn Thuần Chay – Tạo Hòa Bình",
  theme: "Khởi đầu xanh – Lan tỏa yêu thương",
  adultTicket: {
    code: "ADULT" as const,
    title: "VÉ NGƯỜI LỚN",
    priceVnd: 129000,
    priceShort: "129K",
    condition: "Áp dụng cho khách cao từ 1,3m trở lên",
    perGuestNote: "Mỗi vé dành cho 01 khách",
    timeLabel: "16h00 – 20h00, ngày 02/01/2027",
    imageSrc: "/images/official/official-adult-ticket.webp",
    imageAlt:
      "Mẫu vé người lớn 129.000 VNĐ Đại tiệc Buffet Thuần chay 40 món — Vegan Food Fair 2027 tại Bảo tàng Quảng Trị",
    width: 1024,
    height: 537,
  },
  childTicket: {
    code: "CHILD" as const,
    title: "VÉ TRẺ EM",
    priceVnd: 59000,
    priceShort: "59K",
    condition: "Áp dụng cho trẻ từ đủ 3 tuổi, cao dưới 1,3m",
    perGuestNote: "Mỗi vé dành cho 01 khách",
    timeLabel: "16h00 – 20h00, ngày 02/01/2027",
    imageSrc: "/images/official/official-child-ticket.webp",
    imageAlt:
      "Mẫu vé trẻ em 59.000 VNĐ Đại tiệc Buffet Thuần chay 40 món — Vegan Food Fair 2027 tại Bảo tàng Quảng Trị",
    width: 1024,
    height: 554,
  },
  menuCountDiscrepancyNote:
    "Poster sử dụng tên chương trình chính thức là Đại tiệc Buffet Thuần chay 40 món, trong khi bảng thực đơn in ấn có tổng cộng 41 mục (bao gồm 02 món nước uống: Trà đào cam sả và Nước sâm). Website giữ nguyên tên chương trình và toàn bộ danh sách thực đơn để đảm bảo thông tin trung thực trong lúc chờ Ban Tổ chức xác nhận.",
} as const;

export const BUFFET_MENU_CATEGORIES: BuffetMenuCategory[] = [
  {
    id: "khai-vi",
    label: "Khai vị",
    countLabel: "07 món",
    items: [
      { number: 1, name: "Thanh Nem Quảng Trị" },
      { number: 2, name: "Nấm Ngọc An Nhiên" },
      { number: 3, name: "Bách Hoa Cẩm Vị" },
      { number: 4, name: "Ngọc Sương Hải Vị" },
      { number: 5, name: "Ngũ Sắc Cẩm Hoa" },
      { number: 6, name: "Ngọc Cuốn Thanh Xuân" },
      { number: 7, name: "Ngũ Quả Thăng Hoa" },
    ],
  },
  {
    id: "mon-chinh",
    label: "Món chính",
    countLabel: "24 món",
    items: [
      { number: 1, name: "Sợi Vàng Thanh Xuân" },
      { number: 2, name: "Lộc Lọc Vị Quảng" },
      { number: 3, name: "Ram cuốn Thanh Tịnh" },
      { number: 4, name: "Cơm Chiên Dương Châu" },
      { number: 5, name: "Bánh mì kẹp An Nhiên" },
      { number: 6, name: "Ngọc Vị Thăng Hoa" },
      { number: 7, name: "Cơm Ngọc Hải Nam" },
      { number: 8, name: "Kim Sa Tịnh Vị" },
      { number: 9, name: "Bít Tết Hoàng Kim" },
      { number: 10, name: "Tam Sắc Xiên Hoa" },
      { number: 11, name: "Kim Vị Chua Ngọt" },
      { number: 12, name: "Ngọc Thực Ngũ Sắc" },
      { number: 13, name: "Bắp Ngọc Kim Cuốn" },
      { number: 14, name: "Bánh Chưng Xứ Quảng" },
      { number: 15, name: "Kim Sắc Bánh Xèo" },
      { number: 16, name: "Cẩm Vị Nướng Bánh Hỏi" },
      { number: 17, name: "Mộc Hoa Kim Bánh" },
      { number: 18, name: "Nấm Ngọc Ngũ Sắc" },
      { number: 19, name: "Kim Vân Hội Tụ" },
      { number: 20, name: "Thanh Vị Rau Thơm" },
      { number: 21, name: "Bạch Ngọc Kim Tâm" },
      { number: 22, name: "Tam Hoa Ngọc Chả" },
      { number: 23, name: "Sả Vàng Rô Ti" },
      { number: 24, name: "Cơm Cuộn Sushi" },
    ],
  },
  {
    id: "mon-nuoc",
    label: "Món nước",
    countLabel: "02 món",
    items: [
      { number: 1, name: "Cháo Ngọc Tịnh Tâm" },
      { number: 2, name: "Súp Hương Vị Biển" },
    ],
  },
  {
    id: "nuoc-uong",
    label: "Nước uống",
    countLabel: "02 món",
    items: [
      { number: 1, name: "Trà đào cam sả" },
      { number: 2, name: "Nước sâm" },
    ],
  },
  {
    id: "trang-mieng",
    label: "Tráng miệng",
    countLabel: "06 món",
    items: [
      { number: 1, name: "Bánh ít Lá Gai" },
      { number: 2, name: "Bánh Cam Thanh Đạm" },
      { number: 3, name: "Bánh hạnh nhân" },
      { number: 4, name: "Táo" },
      { number: 5, name: "Nho" },
      { number: 6, name: "Thanh long" },
    ],
  },
];

export interface OfficialPublicationItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  width: number;
  height: number;
  isSampleTicket?: boolean;
}

export const OFFICIAL_PUBLICATIONS: OfficialPublicationItem[] = [
  {
    id: "pub-menu",
    title: "Poster thực đơn Đại tiệc Buffet",
    subtitle: "Thực đơn chính thức • 16h00 – 20h00, 02/01/2027",
    description:
      "Ấn phẩm thực đơn Đại tiệc Buffet Thuần chay tại Bảo tàng Quảng Trị – 08 Hùng Vương, Đồng Hới kèm linh vật Lộc Lọc và mã QR chính thức.",
    imageSrc: "/images/official/official-buffet-menu.webp",
    imageAlt:
      "Poster thực đơn chính thức Đại tiệc Buffet Thuần chay Vegan Food Fair 2027 tại Bảo tàng Quảng Trị",
    width: 582,
    height: 1024,
  },
  {
    id: "pub-pricing",
    title: "Poster thông báo giá vé",
    subtitle: "Vé Người lớn 129K • Vé Trẻ em 59K",
    description:
      "Thông báo giá vé Đại tiệc Buffet Thuần chay chính thức cùng thông tin thời gian, địa điểm, linh vật Lộc Lọc và hotline đặt vé.",
    imageSrc: "/images/official/official-buffet-ticket-pricing.webp",
    imageAlt:
      "Poster thông báo giá vé Đại tiệc Buffet Thuần chay 129.000 VNĐ người lớn và 59.000 VNĐ trẻ em Vegan Food Fair 2027",
    width: 684,
    height: 1024,
  },
  {
    id: "pub-adult-ticket",
    title: "Mẫu vé người lớn",
    subtitle: "129.000 VNĐ • Khách cao từ 1,3m trở lên",
    description:
      "Mẫu vé in ấn dành cho 01 người lớn tham dự Đại tiệc Buffet Thuần chay và chương trình chính 3 ngày của lễ hội (mẫu tham khảo, không thay thế vé điện tử vào cửa).",
    imageSrc: "/images/official/official-adult-ticket.webp",
    imageAlt:
      "Mẫu vé người lớn 129.000 VNĐ Đại tiệc Buffet Thuần chay Vegan Food Fair 2027 và lịch trình chính 3 ngày",
    width: 1024,
    height: 537,
    isSampleTicket: true,
  },
  {
    id: "pub-child-ticket",
    title: "Mẫu vé trẻ em",
    subtitle: "59.000 VNĐ • Trẻ từ đủ 3 tuổi, cao dưới 1,3m",
    description:
      "Mẫu vé in ấn dành cho 01 trẻ em tham dự Đại tiệc Buffet Thuần chay ngày 02/01/2027 (mẫu tham khảo, không thay thế vé điện tử vào cửa).",
    imageSrc: "/images/official/official-child-ticket.webp",
    imageAlt:
      "Mẫu vé trẻ em 59.000 VNĐ Đại tiệc Buffet Thuần chay Vegan Food Fair 2027 tại Bảo tàng Quảng Trị",
    width: 1024,
    height: 554,
    isSampleTicket: true,
  },
];
