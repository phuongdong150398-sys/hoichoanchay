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
    unit: "Ngày trải nghiệm",
    note: "31/12/2026 – 02/01/2027",
  },
  {
    value: "33",
    unit: "Vị trí gian hàng",
    note: "Kích thước tiêu chuẩn 3 × 3 m",
  },
  {
    value: "10",
    unit: "Hoạt động 3 ngày",
    note: "Gieo Mầm – Lan Tỏa – Kết Nối",
  },
  {
    value: "40",
    unit: "Món Buffet thuần chay",
    note: "16:00 – 20:00 ngày 02/01/2027",
  },
] as const;

export const EVENT_STORY = {
  eyebrow: "Khởi đầu năm mới 2027",
  title: "Hành trình ẩm thực xanh, văn hóa bản địa và kết nối yêu thương",
  paragraphs: [
    "Chào đón năm mới 2027 bằng hành trình trải nghiệm ẩm thực xanh, khám phá bản sắc văn hóa và kết nối cộng đồng. Vegan Food Fair 2027 là nơi hội tụ ẩm thực thuần chay, nghệ thuật truyền thống, workshop dinh dưỡng – vận động và lối sống thân thiện với môi trường.",
    "Trong ba ngày diễn ra sự kiện (Gieo Mầm – Lan Tỏa – Kết Nối), người dân và du khách sẽ được khám phá không gian ẩm thực đa dạng, thưởng thức trình diễn áo dài Đoan Trang, văn nghệ dân tộc Quảng Trị và tham gia các hoạt động cộng đồng đầy ý nghĩa.",
    "Hướng tới Năm Du lịch quốc gia – Quảng Trị 2027, sự kiện mong muốn quảng bá bản sắc quê hương, phát triển du lịch xanh và lan tỏa tinh thần nhân ái từ những lựa chọn bền vững mỗi ngày.",
  ],
};

export const FEATURED_ACTIVITIES: ActivityItem[] = [
  {
    slug: "khai-mac-van-nghe-ao-dai-doan-trang",
    number: "01",
    title: "Ngày 01 – GIEO MẦM: Khai mạc, Văn nghệ & Áo dài Đoan Trang",
    subtitle: "Khởi đầu hành trình xanh • Nghi thức Thắp sáng hồn Việt",
    timeLabel: "17:00 – 19:00 | 31/12/2026",
    locationLabel: "Sân khấu chính – Khu vực Bảo tàng Quảng Trị",
    summary:
      "Đêm khai mạc chào đón năm mới với Lễ khai mạc trang trọng, Văn nghệ dân tộc Quảng Trị, Trình diễn áo dài Đoan Trang và Nghi thức Thắp sáng hồn Việt.",
    description:
      "Mở đầu hành trình 3 ngày bằng những giá trị văn hóa đậm đà bản sắc dân tộc, kết nối truyền thống Quảng Trị với thông điệp sống xanh thanh lịch trong thời khắc chuyển giao năm mới.",
    highlights: [
      "17:00 – 17:30: Lễ khai mạc Hội chợ Ẩm thực Thuần chay.",
      "17:30 – 18:00: Văn nghệ dân tộc Quảng Trị.",
      "18:00 – 18:30: Trình diễn áo dài Đoan Trang.",
      "18:30 – 19:00: Nghi thức Thắp sáng hồn Việt.",
    ],
    imageSrc: "/images/activity-02-ao-dai.jpg",
    imageAlt: "Trình diễn áo dài Đoan Trang & Lễ khai mạc Ngày 01 – Gieo Mầm",
    isTentative: false,
    ctaLabel: "Xem lịch trình ngày 31/12",
    ctaHref: "/lich-trinh",
    accentTone: "ivory",
  },
  {
    slug: "banh-mi-yeu-thuong-va-workshop-xanh",
    number: "02",
    title: "Ngày 02 – LAN TỎA: Bánh mì yêu thương, Gian bếp xanh & Vẽ tranh",
    subtitle: "Trao yêu thương – Gửi an lành",
    timeLabel: "07:30 – 21:00 | 01/01/2027",
    locationLabel: "Khuôn viên Bảo tàng Quảng Trị",
    summary:
      "Chuỗi hoạt động cộng đồng ngày đầu năm: Bánh mì yêu thương – Trao lộc đầu năm, Workshop Gian bếp xanh, Vẽ tranh vì hòa bình và Đêm hội ngộ xanh (dự kiến).",
    description:
      "Một ngày trọn vẹn sẻ chia và sáng tạo dành cho gia đình, thanh thiếu niên và du khách cùng thực hành lối sống xanh an lành tại khuôn viên Bảo tàng Quảng Trị.",
    highlights: [
      "07:30 – 09:00: Bánh mì yêu thương – Trao lộc đầu năm.",
      "09:30 – 11:30: Workshop Gian bếp xanh.",
      "14:30 – 16:30: Vẽ tranh vì hòa bình.",
      "19:00 – 21:00: Đêm hội ngộ xanh (Dự kiến).",
    ],
    imageSrc: "/images/gallery-06-checkin.jpg",
    imageAlt: "Hoạt động cộng đồng Vẽ tranh vì hòa bình & Bánh mì yêu thương",
    isTentative: true,
    tentativeNote:
      "Chương trình Đêm hội ngộ xanh (19:00 – 21:00) hiện đang ở trạng thái Dự kiến theo thông báo của Ban Tổ chức.",
    ctaLabel: "Xem lịch trình ngày 01/01",
    ctaHref: "/lich-trinh",
    accentTone: "beige",
  },
  {
    slug: "workshop-danh-thuc-sinh-khi",
    number: "03",
    title: "Workshop Đánh thức sinh khí – Dinh dưỡng & Vận động",
    subtitle: "Ngày 03 – KẾT NỐI • Hội tụ những giá trị xanh",
    timeLabel: "08:30 – 10:15 | 02/01/2027",
    locationLabel: "Khuôn viên Bảo tàng Quảng Trị",
    summary:
      "Chia sẻ kiến thức dinh dưỡng thuần thực vật và thực hành vận động nâng cao sức khỏe, tái tạo năng lượng xanh cho cộng đồng trong sáng ngày 02/01/2027.",
    description:
      "Hoạt động mở đầu ngày thứ ba của hành trình Kết Nối, giúp người tham dự tiếp cận phương pháp chăm sóc thân – tâm cân bằng thông qua dinh dưỡng thực vật và vận động khoa học.",
    highlights: [
      "08:30 – 10:15 sáng ngày 02/01/2027 tại khuôn viên Bảo tàng Quảng Trị.",
      "Kết hợp kiến thức dinh dưỡng thuần thực vật và thực hành vận động.",
      "Lịch trình có thể được điều chỉnh theo thông báo của Ban Tổ chức.",
    ],
    imageSrc: "/images/activity-03-yoga.jpg",
    imageAlt: "Workshop Đánh thức sinh khí – Dinh dưỡng & Vận động",
    isTentative: false,
    ctaLabel: "Xem lịch trình ngày 02/01",
    ctaHref: "/lich-trinh",
    accentTone: "ivory",
  },
  {
    slug: "khong-gian-am-thuc-va-san-pham-xanh",
    number: "04",
    title: "Không gian văn hóa ẩm thực thuần chay & sản phẩm xanh",
    subtitle: "Hệ thống gian hàng tiêu chuẩn 3 × 3 m (Nhóm A & Nhóm B)",
    timeLabel: "31/12/2026 – 02/01/2027",
    locationLabel: "Khu vực Bảo tàng Quảng Trị, đường Quang Trung",
    summary:
      "Các cụm gian hàng ẩm thực thuần chay, đặc sản địa phương, nông sản sạch, sản phẩm OCOP và sản phẩm thân thiện môi trường được bố trí khoa học trên mặt bằng hội chợ.",
    description:
      "Không gian mở cửa tự do cho người dân và du khách tham quan, thưởng thức ẩm thực thực vật sáng tạo, quét mã QR tại từng gian hàng để xem thông tin đơn vị và sản phẩm.",
    highlights: [
      "Vào cửa tự do suốt 03 ngày diễn ra hội chợ.",
      "Gian hàng tiêu chuẩn kích thước 3 × 3 m phân chia theo Nhóm A & Nhóm B, tách biệt Khu Bảo vệ và Khu Sơ chế.",
      "Hỗ trợ tra cứu vị trí trực quan trên Sơ đồ gian hàng tương tác và quét mã QR.",
    ],
    imageSrc: "/images/activity-04-gian-hang.jpg",
    imageAlt: "Không gian văn hóa ẩm thực thuần chay và sản phẩm xanh",
    isTentative: true,
    tentativeNote:
      "Tình trạng các gian hàng đang được Ban Tổ chức rà soát, đối chiếu và cập nhật trực tiếp trên Sơ đồ gian hàng.",
    ctaLabel: "XEM SƠ ĐỒ & ĐĂNG KÝ GIAN HÀNG",
    ctaHref: "/so-do-gian-hang",
    accentTone: "beige",
  },
  {
    slug: "dai-tiec-buffet-thuan-chay-40-mon",
    number: "05",
    title: "Lễ bế mạc & Đại tiệc Buffet Thuần chay 40 món",
    subtitle: "Ngày 03 – KẾT NỐI • Vé đăng ký riêng",
    timeLabel: "16:00 – 20:00 | 02/01/2027",
    locationLabel: "Khuôn viên Bảo tàng Quảng Trị",
    summary:
      "Nghi thức tổng kết hành trình 3 ngày kết hợp Đại tiệc Buffet Thuần chay 40 món (vé đăng ký riêng) tôn vinh nghệ thuật ẩm thực thực vật và nguyên liệu địa phương.",
    description:
      "Khép lại hành trình ba ngày lễ hội bằng một đại tiệc ấm áp, nơi thực khách thưởng thức 40 món thuần chay được chuẩn bị công phu và sẻ chia niềm vui đầu năm mới 2027.",
    highlights: [
      "Thời gian chung Lễ bế mạc & Đại tiệc Buffet: 16:00 – 20:00 ngày 02/01/2027.",
      "Thực đơn 40 món thuần chay đa dạng từ khai vị, món chính đến tráng miệng.",
      "Vé đăng ký riêng (399.000 VNĐ/người), phát hành vé điện tử QR cho từng lượt check-in.",
    ],
    imageSrc: "/images/activity-05-buffet-40-mon.jpg",
    imageAlt: "Đại tiệc Buffet Thuần chay 40 món",
    isTentative: false,
    tentativeNote:
      "Khung giờ 16:00 – 20:00 bao gồm cả Lễ bế mạc và Đại tiệc Buffet Thuần chay 40 món. Lịch trình có thể được điều chỉnh theo thông báo của Ban Tổ chức.",
    ctaLabel: "ĐĂNG KÝ MUA VÉ BUFFET",
    ctaHref: "/dang-ky/buffet-40-mon",
    accentTone: "forest",
  },
];

export const SCHEDULE_DAYS: ScheduleDay[] = [
  {
    dateKey: "2026-12-31",
    dateLabel: "31/12/2026",
    dayNumberLabel: "Ngày 01",
    themeName: "GIEO MẦM",
    themeTitle: "Ngày 01 – GIEO MẦM",
    themeSubtitle: "Khởi đầu hành trình xanh",
    slots: [
      {
        id: "d1-1",
        startTime: "17:00",
        endTime: "17:30",
        time: "17:00 – 17:30",
        title: "Lễ khai mạc",
        description:
          "Nghi thức khai mạc Hội chợ Ẩm thực Thuần chay – Vegan Food Fair 2027.",
        location: "Sân khấu chính – Khu vực Bảo tàng Quảng Trị",
        category: "Nghi thức",
        isTentative: false,
        imageSrc: "/images/gallery-01-khong-gian.jpg",
      },
      {
        id: "d1-2",
        startTime: "17:30",
        endTime: "18:00",
        time: "17:30 – 18:00",
        title: "Văn nghệ dân tộc Quảng Trị",
        description:
          "Chương trình nghệ thuật mang đậm bản sắc văn hóa dân tộc Quảng Trị.",
        location: "Sân khấu chính – Khu vực Bảo tàng Quảng Trị",
        category: "Văn hóa nghệ thuật",
        isTentative: false,
        imageSrc: "/images/gallery-04-ao-dai.jpg",
      },
      {
        id: "d1-3",
        startTime: "18:00",
        endTime: "18:30",
        time: "18:00 – 18:30",
        title: "Trình diễn áo dài Đoan Trang",
        description:
          "Trình diễn áo dài truyền thống Việt Nam tôn vinh vẻ đẹp di sản văn hóa.",
        location: "Sân khấu chính – Khu vực Bảo tàng Quảng Trị",
        category: "Trình diễn",
        isTentative: false,
        activitySlug: "khai-mac-van-nghe-ao-dai-doan-trang",
        imageSrc: "/images/activity-02-ao-dai.jpg",
      },
      {
        id: "d1-4",
        startTime: "18:30",
        endTime: "19:00",
        time: "18:30 – 19:00",
        title: "Nghi thức Thắp sáng hồn Việt",
        description:
          "Nghi thức lan tỏa ánh sáng xanh, kết nối yêu thương trong đêm giao thừa năm mới.",
        location: "Sân khấu chính – Khu vực Bảo tàng Quảng Trị",
        category: "Nghi thức",
        isTentative: false,
        imageSrc: "/images/hero-banner.jpg",
      },
    ],
  },
  {
    dateKey: "2027-01-01",
    dateLabel: "01/01/2027",
    dayNumberLabel: "Ngày 02",
    themeName: "LAN TỎA",
    themeTitle: "Ngày 02 – LAN TỎA",
    themeSubtitle: "Trao yêu thương – Gửi an lành",
    slots: [
      {
        id: "d2-1",
        startTime: "07:30",
        endTime: "09:00",
        time: "07:30 – 09:00",
        title: "Bánh mì yêu thương – Trao lộc đầu năm",
        description:
          "Hoạt động cộng đồng trao gửi những phần bánh mì thuần chay an lành đầu năm mới.",
        location: "Khuôn viên Bảo tàng Quảng Trị",
        category: "Cộng đồng",
        isTentative: false,
        imageSrc: "/images/gallery-06-checkin.jpg",
      },
      {
        id: "d2-2",
        startTime: "09:30",
        endTime: "11:30",
        time: "09:30 – 11:30",
        title: "Workshop Gian bếp xanh",
        description:
          "Trải nghiệm chế biến món ăn thuần chay lành mạnh và thân thiện với môi trường.",
        location: "Khu vực Workshop – Bảo tàng Quảng Trị",
        category: "Workshop",
        isTentative: false,
        imageSrc: "/images/story-quang-tri.jpg",
      },
      {
        id: "d2-3",
        startTime: "14:30",
        endTime: "16:30",
        time: "14:30 – 16:30",
        title: "Vẽ tranh vì hòa bình",
        description:
          "Hoạt động sáng tác nghệ thuật cộng đồng gửi gắm thông điệp sống xanh và hòa bình.",
        location: "Không gian cộng đồng – Bảo tàng Quảng Trị",
        category: "Nghệ thuật cộng đồng",
        isTentative: false,
        imageSrc: "/images/gallery-06-checkin.jpg",
      },
      {
        id: "d2-4",
        startTime: "19:00",
        endTime: "21:00",
        time: "19:00 – 21:00",
        title: "Đêm hội ngộ xanh",
        description:
          "Chương trình giao lưu nghệ thuật buổi tối kết nối cộng đồng sống xanh.",
        location: "Sân khấu chính – Khu vực Bảo tàng Quảng Trị",
        category: "Giao lưu nghệ thuật",
        isTentative: true,
        imageSrc: "/images/hero-banner.jpg",
      },
    ],
  },
  {
    dateKey: "2027-01-02",
    dateLabel: "02/01/2027",
    dayNumberLabel: "Ngày 03",
    themeName: "KẾT NỐI",
    themeTitle: "Ngày 03 – KẾT NỐI",
    themeSubtitle: "Hội tụ những giá trị xanh",
    slots: [
      {
        id: "d3-1",
        startTime: "08:30",
        endTime: "10:15",
        time: "08:30 – 10:15",
        title: "Workshop Đánh thức sinh khí – Dinh dưỡng & Vận động",
        description:
          "Chia sẻ kiến thức dinh dưỡng thuần thực vật và thực hành vận động nâng cao sức khỏe.",
        location: "Khuôn viên Bảo tàng Quảng Trị",
        category: "Workshop",
        isTentative: false,
        activitySlug: "workshop-danh-thuc-sinh-khi",
        imageSrc: "/images/activity-03-yoga.jpg",
      },
      {
        id: "d3-2",
        startTime: "16:00",
        endTime: "20:00",
        time: "16:00 – 20:00",
        title: "Lễ bế mạc & Đại tiệc Buffet Thuần chay 40 món",
        description:
          "Nghi thức tổng kết 3 ngày lễ hội cùng Đại tiệc Buffet Thuần chay 40 món (vé đăng ký riêng).",
        location: "Khuôn viên Bảo tàng Quảng Trị",
        category: "Ẩm thực & Bế mạc",
        isTentative: false,
        activitySlug: "dai-tiec-buffet-thuan-chay-40-mon",
        registrationHref: "/dang-ky/buffet-40-mon",
        registrationLabel: "Đăng ký vé Buffet 40 món",
        imageSrc: "/images/activity-05-buffet-40-mon.jpg",
      },
    ],
  },
];

export const EXHIBITOR_CATEGORIES = [
  {
    id: "cat-1",
    name: "Ẩm thực thuần chay truyền thống & sáng tạo",
    countLabel: "Đang mở tiếp nhận hồ sơ",
    description:
      "Các món ăn thuần chay đặc sắc, bánh truyền thống, món ăn đường phố lành mạnh và đồ uống thực vật.",
  },
  {
    id: "cat-2",
    name: "Đặc sản Quảng Trị & Sản phẩm OCOP",
    countLabel: "Đang mở tiếp nhận hồ sơ",
    description:
      "Nông sản sạch, đặc sản địa phương, sản phẩm OCOP đạt chuẩn và chế biến từ nguyên liệu bản địa.",
  },
  {
    id: "cat-3",
    name: "Sản phẩm xanh & Lối sống bền vững",
    countLabel: "Đang mở tiếp nhận hồ sơ",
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
    boothLabel: "Khu A • Dự kiến",
    isProvisionalSlot: true,
  },
  {
    id: "ex-slot-2",
    name: "Nhóm Gian hàng Nông sản & OCOP Quảng Trị",
    category: "Đặc sản & OCOP",
    description:
      "Không gian tôn vinh nông sản địa phương và các hợp tác xã sản xuất xanh.",
    boothLabel: "Khu B • Dự kiến",
    isProvisionalSlot: true,
  },
  {
    id: "ex-slot-3",
    name: "Nhóm Gian hàng Sản phẩm Thân thiện Môi trường",
    category: "Sản phẩm xanh",
    description:
      "Trưng bày giải pháp tiêu dùng bền vững, thủ công mỹ nghệ và thực phẩm đóng gói từ thực vật.",
    boothLabel: "Khu C • Dự kiến",
    isProvisionalSlot: true,
  },
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    slug: "cong-bo-du-kien-vegan-food-fair-2027-tai-quang-tri",
    title: "Công bố Hành trình trải nghiệm 3 ngày: Hội chợ Ẩm thực Thuần chay 2027",
    publishedAt: "18/12/2026",
    category: "Thông báo Ban Tổ chức",
    isProvisionalNotice: true,
    excerpt:
      "Công ty TNHH TM&DV Genkan Vegan cập nhật lịch trình chính thức 3 ngày Gieo Mầm – Lan Tỏa – Kết Nối tại Khu vực Bảo tàng Quảng Trị, đường Quang Trung.",
    content: [
      "Hướng tới Năm Du lịch quốc gia – Quảng Trị 2027, Hội chợ Ẩm thực Thuần chay 2027 mang chủ đề 'Khởi đầu xanh – Lan tỏa yêu thương', diễn ra từ ngày 31/12/2026 đến 02/01/2027 tại Khu vực Bảo tàng Quảng Trị, đường Quang Trung.",
      "Chương trình gồm 03 ngày chủ đề: Ngày 01 – GIEO MẦM (31/12/2026) với Lễ khai mạc, Văn nghệ dân tộc Quảng Trị, Trình diễn áo dài Đoan Trang và Nghi thức Thắp sáng hồn Việt; Ngày 02 – LAN TỎA (01/01/2027) với Bánh mì yêu thương – Trao lộc đầu năm, Workshop Gian bếp xanh, Vẽ tranh vì hòa bình và Đêm hội ngộ xanh (dự kiến); Ngày 03 – KẾT NỐI (02/01/2027) với Workshop Đánh thức sinh khí – Dinh dưỡng & Vận động và Lễ bế mạc & Đại tiệc Buffet Thuần chay 40 món.",
      "Sự kiện mở cửa tự do cho khách tham quan khu vực hội chợ (không bao gồm vé Đại tiệc Buffet Thuần chay 40 món và các dịch vụ có thu phí).",
    ],
  },
  {
    slug: "mo-tiep-nhan-ho-so-dang-ky-gian-hang-xanh",
    title: "Mở sơ đồ tương tác & tiếp nhận đăng ký gian hàng thuần chay 3 × 3 m",
    publishedAt: "18/12/2026",
    category: "Gian hàng & Đối tác",
    isProvisionalNotice: true,
    excerpt:
      "Các doanh nghiệp, cơ sở ẩm thực thuần chay và đơn vị sản xuất sản phẩm OCOP, sản phẩm xanh có thể tra cứu Sơ đồ gian hàng và gửi hồ sơ đăng ký trực tuyến.",
    content: [
      "Sơ đồ hội chợ tại Khu vực Bảo tàng Quảng Trị, đường Quang Trung bố trí các cụm gian hàng tiêu chuẩn kích thước 3 × 3 m phân chia theo Nhóm A và Nhóm B, cùng Khu Bảo vệ và Khu Sơ chế tách biệt.",
      "Sau khi tiếp nhận thông tin đăng ký trực tuyến, bộ phận phụ trách của Công ty TNHH TM&DV Genkan Vegan sẽ liên hệ trực tiếp để đối chiếu mã gian hàng, quy chuẩn an toàn thực phẩm thuần chay và xác nhận hồ sơ chính thức.",
    ],
  },
  {
    slug: "linh-vat-loc-loc-chiec-banh-nho-khat-vong-xanh",
    title: "Giới thiệu linh vật Lộc Lọc – Chiếc bánh nhỏ, khát vọng xanh",
    publishedAt: "11/12/2026",
    category: "Văn hóa & Nhận diện",
    isProvisionalNotice: true,
    excerpt:
      "Lấy cảm hứng từ chiếc bánh bột lọc quê hương Quảng Trị, linh vật Lộc Lọc đồng hành cùng khách tham quan trong các hoạt động check-in và lan tỏa lối sống xanh.",
    content: [
      "Linh vật Lộc Lọc mang thông điệp 'Chiếc bánh nhỏ, khát vọng xanh', kết nối nét mộc mạc của ẩm thực truyền thống miền Trung với tinh thần lễ hội hiện đại.",
      "Linh vật đồng hành cùng khách tham quan tại khu vực check-in và các hoạt động trải nghiệm cộng đồng suốt 03 ngày hội chợ.",
    ],
  },
];

export const GALLERY_PREVIEW_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Không gian Hội chợ & Gian hàng xanh 3 × 3 m",
    caption: "Ảnh concept minh họa cổng chào & các cụm gian hàng trên đường Quang Trung",
    category: "Không gian hội chợ",
    imageSrc: "/images/gallery-01-khong-gian.jpg",
    isRealEventPhoto: false,
    aspect: "landscape",
  },
  {
    id: "gal-2",
    title: "Lễ khai mạc & Thắp sáng hồn Việt (31/12/2026)",
    caption: "Ảnh concept minh họa đêm khai mạc Ngày 01 – Gieo Mầm",
    category: "Nghi thức & Văn hóa",
    imageSrc: "/images/hero-banner.jpg",
    isRealEventPhoto: false,
    aspect: "portrait",
  },
  {
    id: "gal-3",
    title: "Lễ bế mạc & Đại tiệc Buffet Thuần chay 40 món",
    caption: "Ảnh concept minh họa Đại tiệc Buffet chiều tối 02/01/2027",
    category: "Buffet 40 món",
    imageSrc: "/images/gallery-03-buffet.jpg",
    isRealEventPhoto: false,
    aspect: "square",
  },
  {
    id: "gal-4",
    title: "Trình diễn áo dài Đoan Trang (18:00 – 18:30 | 31/12)",
    caption: "Ảnh concept minh họa chương trình Trình diễn áo dài Đoan Trang",
    category: "Văn hóa nghệ thuật",
    imageSrc: "/images/gallery-04-ao-dai.jpg",
    isRealEventPhoto: false,
    aspect: "landscape",
  },
  {
    id: "gal-5",
    title: "Workshop Đánh thức sinh khí – Dinh dưỡng & Vận động",
    caption: "Ảnh concept minh họa hoạt động sáng 02/01/2027 (Ngày 03 – Kết Nối)",
    category: "Workshop & Cộng đồng",
    imageSrc: "/images/gallery-05-yoga.jpg",
    isRealEventPhoto: false,
    aspect: "square",
  },
  {
    id: "gal-6",
    title: "Bánh mì yêu thương & Vẽ tranh vì hòa bình (01/01/2027)",
    caption: "Ảnh concept minh họa các hoạt động Ngày 02 – Lan Tỏa",
    category: "Cộng đồng",
    imageSrc: "/images/gallery-06-checkin.jpg",
    isRealEventPhoto: false,
    aspect: "portrait",
  },
];
