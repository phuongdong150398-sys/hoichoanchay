export interface BrandLogoSpec {
  id: "genkan" | "vff" | "thien-nguyen";
  name: string;
  role: string;
  expectedTargetPath: string;
  currentActiveSrc: string | null;
  hasDedicatedHighResFile: boolean;
  note: string;
}

export const BRANDING_LOGOS: BrandLogoSpec[] = [
  {
    id: "genkan",
    name: "GENKAN VEGAN",
    role: "Đại diện tổ chức — Công ty TNHH TM&DV Genkan Vegan",
    expectedTargetPath: "/images/branding/logo-genkan-vegan.png",
    currentActiveSrc: "/images/branding/logo-genkan-vegan.png",
    hasDedicatedHighResFile: true,
    note: "Logo chính thức của Công ty TNHH TM&DV Genkan Vegan — đại diện tổ chức Hội chợ Ẩm thực Thuần chay 2027.",
  },
  {
    id: "vff",
    name: "Biểu tượng hoa xanh và chim hòa bình",
    role: "Nhận diện sự kiện — Hội chợ Ẩm thực Thuần chay (Vegan Food Fair 2027)",
    expectedTargetPath: "/images/branding/logo-vegan-food-fair.png",
    currentActiveSrc: "/images/branding/logo-vegan-food-fair.png",
    hasDedicatedHighResFile: true,
    note: "Biểu tượng chính thức của lễ hội với cánh hoa xanh năm cánh và chim bồ câu trắng — thông điệp 'Hòa bình bắt đầu từ những lựa chọn xanh'.",
  },
  {
    id: "thien-nguyen",
    name: "Thiện Nguyện VEGAN GROUP",
    role: "Đơn vị phối hợp — Thiện Nguyện Vegan Group",
    expectedTargetPath: "/images/branding/logo-thien-nguyen-vegan-group.png",
    currentActiveSrc: "/images/branding/logo-thien-nguyen-vegan-group.png",
    hasDedicatedHighResFile: true,
    note: "Logo chính thức của Thiện Nguyện Vegan Group — đơn vị phối hợp thực hiện các hoạt động thiện nguyện và cộng đồng.",
  },
];

export const MASCOT_OFFICIAL = {
  title: "LỘC LỌC – MẦM XANH CỦA HÒA BÌNH",
  shortName: "Lộc Lọc",
  slogan: "Chiếc bánh nhỏ, khát vọng xanh",
  officialStandaloneSrc: "/images/branding/mascot-loc-loc-official.png",
  officialEventBadgeSrc: "/images/branding/mascot-loc-loc-event.png",
  altStandalone:
    "Linh vật chính thức Lộc Lọc của Hội chợ Ẩm thực Thuần chay — Vegan Food Fair 2027",
  altEventBadge:
    "Linh vật sự kiện Lộc Lọc — Mầm xanh của hòa bình tại Vegan Food Fair 2027",
  meaningHighlights: [
    {
      word: "LỘC",
      description:
        "Gửi gắm ước nguyện về sự sinh sôi, bình an và những khởi đầu tốt đẹp.",
    },
    {
      word: "LỌC",
      description:
        "Vừa gợi nhắc bản sắc ẩm thực quê hương, vừa là lời nhắn nhủ về sự chọn lọc những điều lành trong cuộc sống.",
    },
  ],
  storyParagraphs: [
    "Lấy cảm hứng từ chiếc bánh bột lọc mộc mạc của quê hương Quảng Bình – Quảng Trị, Lộc Lọc mang trong mình hương vị quê nhà, tình người miền Trung và sức sống của những mầm xanh.",
    "Trong tên gọi Lộc Lọc, chữ “Lộc” gửi gắm ước nguyện về sự sinh sôi, bình an và những khởi đầu tốt đẹp; chữ “Lọc” vừa gợi nhắc bản sắc ẩm thực quê hương, vừa là lời nhắn nhủ về sự chọn lọc những điều lành trong cuộc sống.",
    "Lộc Lọc ra đời với mong muốn trở thành một sứ giả nhỏ của lối sống xanh, lan tỏa tình yêu thương, sự tử tế và tinh thần trân trọng muôn loài.",
    "Bởi hòa bình không nhất thiết phải bắt đầu từ những điều lớn lao. Hòa bình có thể bắt đầu từ một bữa ăn, một hành động tử tế, một lựa chọn đầy yêu thương của mỗi chúng ta.",
  ],
  closingLines: [
    "Khởi đầu xanh – Lan tỏa yêu thương.",
    "Hòa bình bắt đầu từ những lựa chọn xanh.",
  ],
} as const;
