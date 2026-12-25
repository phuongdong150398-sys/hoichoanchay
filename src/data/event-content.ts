import type {
  ActivityItem,
  ExhibitorPreview,
  GalleryItem,
  NewsArticle,
  ScheduleDay,
} from "@/types/event";

export const EVENT_STATS = [
  {
    value: "03",
    unit: "Ngày lễ hội",
    note: "31/12/2026 – 02/01/2027",
  },
  {
    value: "30",
    unit: "Gian hàng xanh",
    note: "Ẩm thực, OCOP & sản phẩm xanh",
  },
  {
    value: "40",
    unit: "Món thuần chay",
    note: "Đại tiệc Buffet 16h00 – 20h00 | 02/01",
  },
  {
    value: "Miễn phí",
    unit: "Hội chợ vào cửa tự do",
    note: "Trừ vé Đại tiệc Buffet Thuần chay",
  },
] as const;

export const EVENT_STORY = {
  eyebrow: "Khởi đầu xanh – Lan tỏa yêu thương",
  title: "Hành trình ẩm thực xanh, văn hóa bản địa và tạo hòa bình",
  paragraphs: [
    "Chào đón Tết Dương lịch 2027 tại Đồng Hới, Hội chợ Ẩm thực Thuần chay — Vegan Food Fair 2027 do GENKAN VEGAN tổ chức mang thông điệp 'Ăn Thuần Chay – Tạo Hòa Bình', kết nối cộng đồng yêu ẩm thực thực vật và lối sống bền vững.",
    "Trong ba ngày diễn ra sự kiện (31/12/2026 – 02/01/2027) tại Bảo tàng Quảng Trị – 08 Hùng Vương, Đồng Hới, khách tham quan vào cửa tự do để khám phá 30 gian hàng ẩm thực và sản phẩm xanh, trải nghiệm OCOP & đặc sản địa phương, trình diễn văn hóa nghệ thuật, trình diễn áo dài, hoạt động thiện nguyện, Vẽ tranh Vì Hòa Bình, Yoga cộng đồng và Workshop dinh dưỡng.",
    "Điểm nhấn đặc biệt khép lại hành trình là Đại tiệc Buffet Thuần chay 40 món diễn ra từ 16h00 – 20h00 Thứ Bảy, ngày 02/01/2027 (áp dụng vé riêng 129.000 VNĐ/Người lớn và 59.000 VNĐ/Trẻ em).",
  ],
};

export const FEATURED_ACTIVITIES: ActivityItem[] = [
  {
    slug: "khong-gian-am-thuc-va-san-pham-xanh",
    number: "01",
    title: "30 Gian hàng Ẩm thực, OCOP & Sản phẩm xanh",
    subtitle: "Không gian ẩm thực xanh • Hội chợ vào cửa tự do",
    timeLabel: "31/12/2026 – 02/01/2027",
    locationLabel: "Bảo tàng Quảng Trị – 08 Hùng Vương, Đồng Hới",
    summary:
      "Hội tụ 30 gian hàng ẩm thực thuần chay, trải nghiệm sản phẩm OCOP và đặc sản địa phương Quảng Trị cùng các sản phẩm thân thiện với môi trường.",
    description:
      "Khu vực hội chợ mở cửa tự do cho mọi người dân và du khách tham quan suốt 03 ngày sự kiện, tạo không gian giao thương xanh và tôn vinh nông sản sạch, đặc sản bản địa.",
    highlights: [
      "30 gian hàng ẩm thực thuần chay và sản phẩm xanh.",
      "Trải nghiệm OCOP và đặc sản địa phương Quảng Trị.",
      "Hội chợ vào cửa tự do cho toàn thể khách tham quan.",
    ],
    imageSrc: "/images/activity-04-gian-hang.jpg",
    imageAlt:
      "Không gian 30 gian hàng ẩm thực thuần chay, OCOP và sản phẩm xanh tại Hội chợ Ẩm thực Đồng Hới",
    isTentative: false,
    ctaLabel: "Xem sơ đồ gian hàng",
    ctaHref: "/so-do-gian-hang",
    accentTone: "ivory",
  },
  {
    slug: "van-hoa-nghe-thuat-va-ao-dai",
    number: "02",
    title: "Biểu diễn văn hóa nghệ thuật & Trình diễn áo dài",
    subtitle: "Ngày 01 – GIEO MẦM • 31/12/2026",
    timeLabel: "31/12/2026 (Khung giờ chi tiết theo thông báo BTC)",
    locationLabel: "Bảo tàng Quảng Trị – 08 Hùng Vương, Đồng Hới",
    summary:
      "Khai mạc Hội chợ chào đón năm mới 2027 với các tiết mục biểu diễn văn hóa nghệ thuật đặc sắc, trình diễn áo dài truyền thống và không gian ẩm thực xanh.",
    description:
      "Đưa bản sắc văn hóa Việt Nam vào không gian lễ hội ẩm thực thuần chay, tạo điểm hẹn văn hóa dịp Tết Dương lịch 2027 tại Đồng Hới.",
    highlights: [
      "Lễ Khai mạc Hội chợ Ẩm thực Thuần chay — Vegan Food Fair 2027.",
      "Biểu diễn văn hóa nghệ thuật truyền thống.",
      "Trình diễn áo dài trong không gian lễ hội xanh.",
    ],
    imageSrc: "/images/activity-02-ao-dai.jpg",
    imageAlt:
      "Trình diễn áo dài và biểu diễn văn hóa nghệ thuật tại Lễ hội ẩm thực chay Quảng Trị 2027",
    isTentative: true,
    tentativeNote:
      "Khung giờ chi tiết từng tiết mục Ngày 01 sẽ được Ban Tổ chức công bố và cập nhật chính thức.",
    ctaLabel: "Xem chương trình 3 ngày",
    ctaHref: "/lich-trinh",
    accentTone: "beige",
  },
  {
    slug: "thien-nguyen-va-ve-tranh-vi-hoa-binh",
    number: "03",
    title: "Hoạt động thiện nguyện & Vẽ tranh Vì Hòa Bình",
    subtitle: "Ngày 02 – LAN TỎA • 01/01/2027",
    timeLabel: "01/01/2027 (Khung giờ chi tiết theo thông báo BTC)",
    locationLabel: "Bảo tàng Quảng Trị – 08 Hùng Vương, Đồng Hới",
    summary:
      "Chuỗi hoạt động cộng đồng lan tỏa lòng nhân ái đầu năm mới gồm Hoạt động thiện nguyện và chương trình Vẽ tranh Vì Hòa Bình dành cho mọi lứa tuổi.",
    description:
      "Hiện thực hóa thông điệp 'Ăn Thuần Chay – Tạo Hòa Bình' thông qua những hành động sẻ chia thiết thực và không gian sáng tác nghệ thuật giàu ý nghĩa nhân văn.",
    highlights: [
      "Hoạt động thiện nguyện gắn kết cộng đồng địa phương.",
      "Chương trình Vẽ tranh Vì Hòa Bình cho thiếu nhi, gia đình và du khách.",
      "Mở cửa tự do trong khuôn viên Bảo tàng Quảng Trị.",
    ],
    imageSrc: "/images/gallery-06-checkin.jpg",
    imageAlt:
      "Hoạt động thiện nguyện và Vẽ tranh Vì Hòa Bình tại Vegan Food Fair 2027",
    isTentative: true,
    tentativeNote:
      "Khung giờ cụ thể của Ngày 02 đang chờ Ban Tổ chức xác nhận chính thức.",
    ctaLabel: "Xem chương trình 3 ngày",
    ctaHref: "/lich-trinh",
    accentTone: "ivory",
  },
  {
    slug: "yoga-cong-dong-va-workshop-dinh-duong",
    number: "04",
    title: "Yoga cộng đồng & Workshop dinh dưỡng",
    subtitle: "Ngày 03 – KẾT NỐI • 02/01/2027",
    timeLabel: "02/01/2027 (Khung giờ chi tiết theo thông báo BTC)",
    locationLabel: "Bảo tàng Quảng Trị – 08 Hùng Vương, Đồng Hới",
    summary:
      "Khởi động ngày cuối lễ hội bằng hoạt động Yoga cộng đồng và Workshop dinh dưỡng thuần thực vật trước khi bước vào Đại tiệc Buffet và Lễ Bế mạc.",
    description:
      "Kết nối sức khỏe thân – tâm thông qua thực hành Yoga cộng đồng và trao đổi kiến thức dinh dưỡng khoa học từ thực vật.",
    highlights: [
      "Yoga cộng đồng ngoài trời hưởng ứng lối sống lành mạnh.",
      "Workshop dinh dưỡng thuần chay cùng cộng đồng.",
      "Kết nối vào khung chương trình Ngày 03 trước Đại tiệc Buffet tối.",
    ],
    imageSrc: "/images/activity-03-yoga.jpg",
    imageAlt:
      "Yoga cộng đồng và Workshop dinh dưỡng thuần chay tại Đồng Hới Quảng Trị",
    isTentative: true,
    tentativeNote:
      "Khung giờ tổ chức Yoga cộng đồng và Workshop dinh dưỡng sẽ được Ban Tổ chức cập nhật khi chốt chi tiết.",
    ctaLabel: "Xem chương trình 3 ngày",
    ctaHref: "/lich-trinh",
    accentTone: "beige",
  },
  {
    slug: "dai-tiec-buffet-thuan-chay-40-mon",
    number: "05",
    title: "Đại tiệc Buffet Thuần chay 40 món",
    subtitle: "16h00 – 20h00, Thứ Bảy, 02/01/2027 • Vé đăng ký riêng",
    timeLabel: "16h00 – 20h00 | Thứ Bảy, 02/01/2027",
    locationLabel: "Bảo tàng Quảng Trị – 08 Hùng Vương, Đồng Hới",
    summary:
      "Đại tiệc Buffet Thuần chay 40 món quy tụ các món Khai vị, Món chính, Món nước, Nước uống và Bánh ngọt – Tráng miệng đặc sắc. Giá vé chính thức: 129.000 VNĐ/Người lớn và 59.000 VNĐ/Trẻ em.",
    description:
      "Khép lại 03 ngày lễ hội trong không khí ấm áp với thực đơn phong phú kết hợp ẩm thực truyền thống Quảng Trị và phong vị thuần chay hiện đại. Hội chợ vào cửa tự do; riêng Đại tiệc Buffet áp dụng vé vào cổng theo quy định.",
    highlights: [
      "Thời gian chính thức: 16h00 – 20h00, Thứ Bảy, 02/01/2027.",
      "Vé Người lớn: 129.000 VNĐ (khách cao từ 1,3m trở lên).",
      "Vé Trẻ em: 59.000 VNĐ (trẻ từ đủ 3 tuổi, cao dưới 1,3m).",
      "Mỗi vé dành cho 01 khách tại Bảo tàng Quảng Trị – 08 Hùng Vương, Đồng Hới.",
    ],
    imageSrc: "/images/activity-05-buffet-40-mon.jpg",
    imageAlt:
      "Đại tiệc Buffet Thuần chay 40 món tại Bảo tàng Quảng Trị — Buffet chay Đồng Hới 2027",
    isTentative: false,
    ctaLabel: "Đặt vé Buffet",
    ctaHref: "/dat-ve",
    accentTone: "forest",
  },
];

export const SCHEDULE_DAYS: ScheduleDay[] = [
  {
    dateKey: "2026-12-31",
    dateLabel: "31/12/2026",
    dayNumberLabel: "Ngày 01",
    themeName: "GIEO MẦM",
    themeTitle: "31/12/2026 — GIEO MẦM",
    themeSubtitle: "Khởi đầu hành trình xanh",
    slots: [
      {
        id: "d1-1",
        startTime: "",
        endTime: "",
        time: "Ngày 31/12/2026 (Chờ BTC chốt giờ)",
        title: "Khai mạc Hội chợ",
        description:
          "Nghi thức khai mạc Hội chợ Ẩm thực Thuần chay — Vegan Food Fair 2027 tại Bảo tàng Quảng Trị.",
        location: "Bảo tàng Quảng Trị – 08 Hùng Vương, Đồng Hới",
        category: "Nghi thức",
        isTentative: true,
        activitySlug: "van-hoa-nghe-thuat-va-ao-dai",
        imageSrc: "/images/gallery-01-khong-gian.jpg",
      },
      {
        id: "d1-2",
        startTime: "",
        endTime: "",
        time: "Ngày 31/12/2026 (Chờ BTC chốt giờ)",
        title: "Biểu diễn văn hóa nghệ thuật",
        description:
          "Các tiết mục biểu diễn văn hóa nghệ thuật chào đón năm mới 2027 tại Đồng Hới.",
        location: "Bảo tàng Quảng Trị – 08 Hùng Vương, Đồng Hới",
        category: "Văn hóa nghệ thuật",
        isTentative: true,
        activitySlug: "van-hoa-nghe-thuat-va-ao-dai",
        imageSrc: "/images/story-quang-tri.jpg",
      },
      {
        id: "d1-3",
        startTime: "",
        endTime: "",
        time: "Ngày 31/12/2026 (Chờ BTC chốt giờ)",
        title: "Trình diễn áo dài",
        description:
          "Chương trình trình diễn áo dài tôn vinh vẻ đẹp di sản văn hóa Việt Nam.",
        location: "Bảo tàng Quảng Trị – 08 Hùng Vương, Đồng Hới",
        category: "Trình diễn",
        isTentative: true,
        activitySlug: "van-hoa-nghe-thuat-va-ao-dai",
        imageSrc: "/images/activity-02-ao-dai.jpg",
      },
      {
        id: "d1-4",
        startTime: "",
        endTime: "",
        time: "Suốt ngày 31/12/2026",
        title: "Không gian ẩm thực xanh",
        description:
          "Mở cửa tự do 30 gian hàng ẩm thực thuần chay, trải nghiệm OCOP và đặc sản địa phương.",
        location: "Bảo tàng Quảng Trị – 08 Hùng Vương, Đồng Hới",
        category: "Ẩm thực & Gian hàng",
        isTentative: false,
        activitySlug: "khong-gian-am-thuc-va-san-pham-xanh",
        registrationHref: "/so-do-gian-hang",
        registrationLabel: "Xem sơ đồ gian hàng",
        imageSrc: "/images/activity-04-gian-hang.jpg",
      },
    ],
  },
  {
    dateKey: "2027-01-01",
    dateLabel: "01/01/2027",
    dayNumberLabel: "Ngày 02",
    themeName: "LAN TỎA",
    themeTitle: "01/01/2027 — LAN TỎA",
    themeSubtitle: "Trao yêu thương – Gửi an lành",
    slots: [
      {
        id: "d2-1",
        startTime: "",
        endTime: "",
        time: "Ngày 01/01/2027 (Chờ BTC chốt giờ)",
        title: "Hoạt động thiện nguyện",
        description:
          "Các hoạt động thiện nguyện sẻ chia yêu thương và lan tỏa tinh thần nhân ái ngày đầu năm mới.",
        location: "Bảo tàng Quảng Trị – 08 Hùng Vương, Đồng Hới",
        category: "Thiện nguyện",
        isTentative: true,
        activitySlug: "thien-nguyen-va-ve-tranh-vi-hoa-binh",
        imageSrc: "/images/gallery-06-checkin.jpg",
      },
      {
        id: "d2-2",
        startTime: "",
        endTime: "",
        time: "Ngày 01/01/2027 (Chờ BTC chốt giờ)",
        title: "Vẽ tranh Vì Hòa Bình",
        description:
          "Hoạt động sáng tác nghệ thuật cộng đồng gửi gắm thông điệp 'Ăn Thuần Chay – Tạo Hòa Bình'.",
        location: "Bảo tàng Quảng Trị – 08 Hùng Vương, Đồng Hới",
        category: "Nghệ thuật cộng đồng",
        isTentative: true,
        activitySlug: "thien-nguyen-va-ve-tranh-vi-hoa-binh",
        imageSrc: "/images/gallery-06-checkin.jpg",
      },
    ],
  },
  {
    dateKey: "2027-01-02",
    dateLabel: "02/01/2027",
    dayNumberLabel: "Ngày 03",
    themeName: "KẾT NỐI",
    themeTitle: "02/01/2027 — KẾT NỐI",
    themeSubtitle: "Hội tụ những giá trị xanh",
    slots: [
      {
        id: "d3-1",
        startTime: "",
        endTime: "",
        time: "Ngày 02/01/2027 (Chờ BTC chốt giờ)",
        title: "Yoga cộng đồng",
        description:
          "Thực hành Yoga cộng đồng ngoài trời khơi nguồn năng lượng xanh và lối sống tỉnh thức.",
        location: "Bảo tàng Quảng Trị – 08 Hùng Vương, Đồng Hới",
        category: "Sức khỏe cộng đồng",
        isTentative: true,
        activitySlug: "yoga-cong-dong-va-workshop-dinh-duong",
        imageSrc: "/images/activity-03-yoga.jpg",
      },
      {
        id: "d3-2",
        startTime: "",
        endTime: "",
        time: "Ngày 02/01/2027 (Chờ BTC chốt giờ)",
        title: "Workshop dinh dưỡng",
        description:
          "Chia sẻ kiến thức dinh dưỡng thuần thực vật và cân bằng sức khỏe bền vững.",
        location: "Bảo tàng Quảng Trị – 08 Hùng Vương, Đồng Hới",
        category: "Workshop",
        isTentative: true,
        activitySlug: "yoga-cong-dong-va-workshop-dinh-duong",
        imageSrc: "/images/story-quang-tri.jpg",
      },
      {
        id: "d3-3",
        startTime: "16:00",
        endTime: "20:00",
        time: "16:00 – 20:00 (Chính thức)",
        title: "Đại tiệc Buffet Thuần chay 40 món",
        description:
          "Đại tiệc ẩm thực thuần chay với Vé Người lớn 129.000 VNĐ và Vé Trẻ em 59.000 VNĐ (mỗi vé cho 01 khách).",
        location: "Bảo tàng Quảng Trị – 08 Hùng Vương, Đồng Hới",
        category: "Buffet 40 món",
        isTentative: false,
        activitySlug: "dai-tiec-buffet-thuan-chay-40-mon",
        registrationHref: "/dat-ve",
        registrationLabel: "Đặt vé Buffet",
        imageSrc: "/images/activity-05-buffet-40-mon.jpg",
      },
      {
        id: "d3-4",
        startTime: "",
        endTime: "",
        time: "Ngày 02/01/2027 (Chờ BTC chốt giờ)",
        title: "Bế mạc Hội chợ",
        description:
          "Tổng kết hành trình 03 ngày Hội chợ Ẩm thực Thuần chay — Vegan Food Fair 2027.",
        location: "Bảo tàng Quảng Trị – 08 Hùng Vương, Đồng Hới",
        category: "Nghi thức",
        isTentative: true,
        imageSrc: "/images/hero-banner.jpg",
      },
    ],
  },
];

export const EXHIBITOR_CATEGORIES = [
  {
    id: "cat-1",
    name: "Ẩm thực thuần chay truyền thống & sáng tạo",
    countLabel: "Thuộc quy mô 30 gian hàng",
    description:
      "Các món ăn thuần chay đặc sắc, bánh truyền thống, món ăn đường phố lành mạnh và đồ uống thực vật.",
  },
  {
    id: "cat-2",
    name: "Trải nghiệm OCOP & Đặc sản địa phương",
    countLabel: "Thuộc quy mô 30 gian hàng",
    description:
      "Nông sản sạch, đặc sản địa phương, sản phẩm OCOP đạt chuẩn và chế biến từ nguyên liệu bản địa Quảng Trị.",
  },
  {
    id: "cat-3",
    name: "Sản phẩm xanh & Lối sống bền vững",
    countLabel: "Thuộc quy mô 30 gian hàng",
    description:
      "Đồ gia dụng sinh thái, bao bì phân hủy sinh học, mỹ phẩm thiên nhiên và thủ công mỹ nghệ thân thiện môi trường.",
  },
];

export const EXHIBITOR_PREVIEW_SLOTS: ExhibitorPreview[] = [
  {
    id: "ex-slot-1",
    name: "Nhóm Gian hàng Ẩm thực Thuần chay",
    category: "Ẩm thực thuần chay",
    description:
      "Danh sách thương hiệu chính thức sẽ được cập nhật sau khi Ban Tổ chức duyệt hồ sơ đăng ký.",
    boothLabel: "Nhóm A • Tiêu chuẩn 3 × 3 m",
    isProvisionalSlot: true,
  },
  {
    id: "ex-slot-2",
    name: "Nhóm Gian hàng OCOP & Đặc sản Quảng Trị",
    category: "Đặc sản & OCOP",
    description:
      "Không gian tôn vinh nông sản địa phương, sản phẩm OCOP và các hợp tác xã sản xuất xanh.",
    boothLabel: "Nhóm B • Tiêu chuẩn 3 × 3 m",
    isProvisionalSlot: true,
  },
  {
    id: "ex-slot-3",
    name: "Nhóm Gian hàng Sản phẩm Thân thiện Môi trường",
    category: "Sản phẩm xanh",
    description:
      "Trưng bày giải pháp tiêu dùng bền vững, thủ công mỹ nghệ và thực phẩm đóng gói từ thực vật.",
    boothLabel: "Khu gian hàng xanh",
    isProvisionalSlot: true,
  },
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    slug: "cong-bo-gia-ve-va-thuc-don-buffet-thuan-chay-40-mon",
    title:
      "Công bố giá vé và thực đơn chính thức Đại tiệc Buffet Thuần chay 40 món",
    publishedAt: "25/12/2026",
    category: "Thông báo chính thức",
    isProvisionalNotice: false,
    excerpt:
      "Ban Tổ chức GENKAN VEGAN công bố mức giá vé chính thức 129.000 VNĐ/Người lớn và 59.000 VNĐ/Trẻ em cùng thực đơn chi tiết cho Đại tiệc Buffet tối 02/01/2027.",
    content: [
      "Đại tiệc Buffet Thuần chay 40 món sẽ chính thức diễn ra từ 16h00 – 20h00, Thứ Bảy, ngày 02/01/2027 tại Bảo tàng Quảng Trị – 08 Hùng Vương, Đồng Hới.",
      "Giá vé chính thức gồm 02 hạng mức: Vé Người lớn 129.000 VNĐ (áp dụng cho khách cao từ 1,3m trở lên) và Vé Trẻ em 59.000 VNĐ (áp dụng cho trẻ từ đủ 3 tuổi, cao dưới 1,3m). Mỗi vé dành cho 01 khách.",
      "Khu vực hội chợ vẫn mở cửa tự do suốt 03 ngày (31/12/2026 – 02/01/2027) để người dân và du khách tham quan 30 gian hàng ẩm thực và sản phẩm xanh, trải nghiệm OCOP và các hoạt động văn hóa cộng đồng. Để đặt vé Buffet, vui lòng truy cập trang /dat-ve hoặc liên hệ Hotline 0989 631 186 – 0773 665 656.",
    ],
  },
  {
    slug: "mo-tiep-nhan-ho-so-dang-ky-gian-hang-xanh",
    title:
      "Hội chợ Ẩm thực Thuần chay 2027: 30 gian hàng xanh & Sơ đồ tương tác tại Đồng Hới",
    publishedAt: "18/12/2026",
    category: "Gian hàng & Đối tác",
    isProvisionalNotice: true,
    excerpt:
      "Các doanh nghiệp, cơ sở ẩm thực thuần chay và đơn vị sản xuất sản phẩm OCOP có thể tra cứu Sơ đồ gian hàng 3 × 3 m và gửi hồ sơ đăng ký trực tuyến.",
    content: [
      "Sơ đồ hội chợ tại Bảo tàng Quảng Trị – 08 Hùng Vương, Đồng Hới bố trí các cụm gian hàng tiêu chuẩn kích thước 3 × 3 m cùng khu vực trải nghiệm OCOP và đặc sản địa phương.",
      "Sau khi tiếp nhận thông tin đăng ký trực tuyến, bộ phận phụ trách của Công ty TNHH TM&DV Genkan Vegan sẽ liên hệ trực tiếp qua Hotline 0989 631 186 – 0773 665 656 để đối chiếu mã gian hàng và xác nhận hồ sơ chính thức.",
    ],
  },
  {
    slug: "linh-vat-loc-loc-chiec-banh-nho-khat-vong-xanh",
    title: "Linh vật Lộc Lọc – Chiếc bánh nhỏ, khát vọng xanh",
    publishedAt: "25/12/2026",
    category: "Nhận diện sự kiện",
    isProvisionalNotice: false,
    excerpt:
      "Linh vật Lộc Lọc chính thức xuất hiện trên các ấn phẩm thực đơn, bảng giá vé và mẫu vé Đại tiệc Buffet Thuần chay của Vegan Food Fair 2027.",
    content: [
      "Mang slogan 'Chiếc bánh nhỏ, khát vọng xanh', linh vật Lộc Lọc đồng hành cùng thông điệp 'Ăn Thuần Chay – Tạo Hòa Bình' xuyên suốt các ấn phẩm chính thức của lễ hội.",
      "Khách tham dự có thể nhận diện linh vật Lộc Lọc trên poster thực đơn, mẫu vé người lớn, mẫu vé trẻ em và khu vực đón tiếp check-in tại Bảo tàng Quảng Trị – 08 Hùng Vương, Đồng Hới.",
    ],
  },
];

export const GALLERY_PREVIEW_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Không gian 30 Gian hàng xanh & Ẩm thực Thuần chay",
    caption: "Ảnh concept minh họa không gian cổng chào & gian hàng lễ hội",
    category: "Không gian hội chợ",
    imageSrc: "/images/gallery-01-khong-gian.jpg",
    isRealEventPhoto: false,
    aspect: "landscape",
  },
  {
    id: "gal-2",
    title: "Khai mạc Hội chợ & Biểu diễn văn hóa nghệ thuật",
    caption: "Ảnh concept minh họa đêm khai mạc Ngày 01 – Gieo Mầm (31/12/2026)",
    category: "Văn hóa nghệ thuật",
    imageSrc: "/images/hero-banner.jpg",
    isRealEventPhoto: false,
    aspect: "portrait",
  },
  {
    id: "gal-3",
    title: "Đại tiệc Buffet Thuần chay 40 món",
    caption: "Ảnh concept minh họa Đại tiệc Buffet chiều tối 02/01/2027 (16h00 – 20h00)",
    category: "Buffet 40 món",
    imageSrc: "/images/gallery-03-buffet.jpg",
    isRealEventPhoto: false,
    aspect: "square",
  },
  {
    id: "gal-4",
    title: "Trình diễn áo dài tại Bảo tàng Quảng Trị",
    caption: "Ảnh concept minh họa hoạt động Trình diễn áo dài Ngày 01 – Gieo Mầm",
    category: "Trình diễn áo dài",
    imageSrc: "/images/gallery-04-ao-dai.jpg",
    isRealEventPhoto: false,
    aspect: "landscape",
  },
  {
    id: "gal-5",
    title: "Yoga cộng đồng & Workshop dinh dưỡng",
    caption: "Ảnh concept minh họa hoạt động Ngày 03 – Kết Nối (02/01/2027)",
    category: "Yoga & Workshop",
    imageSrc: "/images/gallery-05-yoga.jpg",
    isRealEventPhoto: false,
    aspect: "square",
  },
  {
    id: "gal-6",
    title: "Hoạt động thiện nguyện & Vẽ tranh Vì Hòa Bình",
    caption: "Ảnh concept minh họa hoạt động cộng đồng Ngày 02 – Lan Tỏa (01/01/2027)",
    category: "Thiện nguyện & Hòa bình",
    imageSrc: "/images/gallery-06-checkin.jpg",
    isRealEventPhoto: false,
    aspect: "portrait",
  },
];
