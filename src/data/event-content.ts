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
    value: "30",
    unit: "Gian hàng dự kiến",
    note: "Ẩm thực thuần chay & sản phẩm xanh",
  },
  {
    value: "05",
    unit: "Hoạt động trọng điểm",
    note: "Văn hóa, nghệ thuật & cộng đồng",
  },
  {
    value: "40",
    unit: "Món Buffet thuần chay",
    note: "Đại tiệc tối 02/01/2027",
  },
] as const;

export const EVENT_STORY = {
  eyebrow: "Khởi đầu năm mới 2027",
  title: "Hành trình ẩm thực xanh, văn hóa bản địa và kết nối yêu thương",
  paragraphs: [
    "Chào đón năm mới 2027 bằng hành trình trải nghiệm ẩm thực xanh, khám phá bản sắc văn hóa và kết nối cộng đồng. Vegan Food Fair 2027 là nơi hội tụ ẩm thực, văn hóa, nghệ thuật, thể thao và lối sống thân thiện với môi trường.",
    "Trong ba ngày diễn ra sự kiện, người dân và du khách sẽ được khám phá không gian ẩm thực đa dạng, thưởng thức nghệ thuật truyền thống và tham gia các hoạt động cộng đồng đầy ý nghĩa.",
    "Hướng tới Năm Du lịch quốc gia – Quảng Trị 2027, sự kiện mong muốn quảng bá bản sắc quê hương, phát triển du lịch xanh và lan tỏa tinh thần nhân ái từ những lựa chọn bền vững mỗi ngày.",
  ],
};

export const FEATURED_ACTIVITIES: ActivityItem[] = [
  {
    slug: "banh-loc-que-huong",
    number: "01",
    title: "Bánh lọc quê hương – Kết nối non sông",
    subtitle: "Trình diễn nghệ thuật ẩm thực truyền thống Quảng Trị",
    timeLabel: "15h00 – 20h00 | 31/12/2026",
    locationLabel: "Bảo tàng Quảng Trị (Dự kiến)",
    summary:
      "Trình diễn nghệ thuật ẩm thực với mục tiêu đề xuất 10.000 chiếc bánh bột lọc thuần chay tạo hình bản đồ Việt Nam kết hợp mô hình Quảng Bình Quan, hướng tới xác lập Kỷ lục Việt Nam.",
    description:
      "Hoạt động tôn vinh nghề làm bánh bột lọc truyền thống, tình yêu quê hương và bản sắc ẩm thực địa phương. Từng chiếc bánh thuần chay được chế biến tinh tế từ nguyên liệu thực vật tự nhiên, kết nối hình ảnh non sông đất nước trong thời khắc chuyển giao năm mới.",
    highlights: [
      "Mục tiêu đề xuất: 10.000 chiếc bánh bột lọc thuần chay (chỉ tiêu dự kiến, đang hoàn thiện hồ sơ xác lập kỷ lục).",
      "Tạo hình bản đồ Việt Nam kết hợp mô hình Quảng Bình Quan.",
      "Tôn vinh nghệ nhân làm bánh truyền thống và ẩm thực thuần chay địa phương.",
    ],
    imageSrc: "/images/activity-01-banh-loc.jpg",
    imageAlt: "Ảnh concept trình diễn bánh bột lọc thuần chay tạo hình bản đồ Việt Nam",
    isTentative: true,
    tentativeNote:
      "Con số 10.000 chiếc bánh là mục tiêu đề xuất; hồ sơ công nhận Kỷ lục Việt Nam đang trong quá trình xác nhận.",
    ctaLabel: "Xem lịch trình ngày 31/12",
    ctaHref: "/schedule",
    accentTone: "ivory",
  },
  {
    slug: "ao-dai-viet-sac-xuan",
    number: "02",
    title: "Áo dài Việt – Sắc xuân quê hương",
    subtitle: "Chương trình trình diễn áo dài truyền thống",
    timeLabel: "Tối 01/01/2027 (Dự kiến)",
    locationLabel: "Sân khấu chính Hội chợ",
    summary:
      "Chương trình trình diễn áo dài truyền thống dự kiến phối hợp với Nghệ nhân Áo dài Đoan Trang, tôn vinh vẻ đẹp trang phục Việt Nam và kết nối các giá trị văn hóa dân tộc trong không khí năm mới.",
    description:
      "Trong ánh sáng ấm áp của đêm đầu năm 2027, tà áo dài Việt Nam trở thành nhịp cầu nối liền di sản văn hóa truyền thống với tinh thần sống xanh thanh lịch, nhẹ nhàng và nhân văn.",
    highlights: [
      "Dự kiến phối hợp thực hiện cùng Nghệ nhân Áo dài Đoan Trang.",
      "Tôn vinh nét đẹp truyền thống Việt Nam trong không gian lễ hội xanh.",
      "Lồng ghép giao lưu văn nghệ chào xuân mới.",
    ],
    imageSrc: "/images/activity-02-ao-dai.jpg",
    imageAlt: "Ảnh concept trình diễn Áo dài Việt – Sắc xuân quê hương",
    isTentative: true,
    tentativeNote:
      "Lịch trình chi tiết và khách mời nghệ nhân đang chờ xác nhận chính thức từ Ban Tổ chức.",
    ctaLabel: "Xem lịch trình ngày 01/01",
    ctaHref: "/schedule",
    accentTone: "beige",
  },
  {
    slug: "quang-tri-buoc-chan-xanh",
    number: "03",
    title: "Chương trình Yoga Cộng Đồng",
    subtitle: "Khơi nguồn năng lượng xanh • Sáng 02/01/2027",
    timeLabel: "06h00 – 08h30 | 02/01/2027 (Dự kiến)",
    locationLabel: "Khuôn viên Bảo tàng Quảng Trị (Dự kiến)",
    summary:
      "Chương trình Yoga Cộng Đồng hưởng ứng lối sống tỉnh thức và bảo vệ môi trường. Khởi đầu năm mới bằng hơi thở an lành, rèn luyện thể chất và kết nối năng lượng tích cực cùng cộng đồng.",
    description:
      "Buổi thực hành Yoga ngoài trời dành cho mọi lứa tuổi trong không khí trong lành đầu năm mới 2027, lan tỏa tinh thần sống chậm, khỏe mạnh và hài hòa với thiên nhiên.",
    highlights: [
      "Chương trình Yoga Cộng Đồng ngoài trời vào sáng ngày 02/01/2027.",
      "Chỉ mở đăng ký chính thức khi phương án tổ chức, huấn luyện viên hướng dẫn và điều kiện an toàn được Ban Tổ chức thống nhất.",
      "Phù hợp cho cá nhân, gia đình và các câu lạc bộ yêu thích lối sống xanh.",
    ],
    imageSrc: "/images/activity-03-yoga.jpg",
    imageAlt: "Ảnh concept chương trình Yoga Cộng Đồng buổi sáng",
    isTentative: true,
    tentativeNote:
      "Khung giờ chi tiết, hướng dẫn viên và yêu cầu thảm tập đang chờ Ban Tổ chức xác nhận chính thức.",
    ctaLabel: "ĐĂNG KÝ YOGA CỘNG ĐỒNG",
    ctaHref: "/register/run",
    accentTone: "ivory",
  },
  {
    slug: "khong-gian-am-thuc-va-san-pham-xanh",
    number: "04",
    title: "Không gian văn hóa ẩm thực thuần chay & sản phẩm xanh",
    subtitle: "Hội chợ trải nghiệm 30 gian hàng dự kiến",
    timeLabel: "31/12/2026 – 02/01/2027",
    locationLabel: "Khuôn viên Bảo tàng Quảng Trị (Dự kiến)",
    summary:
      "Dự kiến 30 gian hàng ẩm thực thuần chay, đặc sản địa phương, nông sản, sản phẩm OCOP và sản phẩm thân thiện với môi trường; trải nghiệm chế biến món ăn, kết nối doanh nghiệp và người tiêu dùng.",
    description:
      "Không gian mở cửa tự do cho người dân và du khách tham quan, thưởng thức ẩm thực thực vật sáng tạo, tìm hiểu sản phẩm OCOP địa phương và giao lưu trực tiếp với các thương hiệu xanh.",
    highlights: [
      "Vào cửa tự do suốt 03 ngày diễn ra hội chợ.",
      "Dự kiến quy tụ 30 gian hàng ẩm thực chay, nông sản sạch, OCOP và sản phẩm sinh thái.",
      "Hoạt động trải nghiệm chế biến món ăn và kết nối giao thương xanh.",
    ],
    imageSrc: "/images/activity-04-gian-hang.jpg",
    imageAlt: "Ảnh concept không gian văn hóa ẩm thực thuần chay và sản phẩm xanh",
    isTentative: true,
    tentativeNote:
      "Số lượng 30 gian hàng là quy mô dự kiến; phí tham gia gian hàng sẽ được Ban Tổ chức thông báo trực tiếp khi xác nhận.",
    ctaLabel: "ĐĂNG KÝ GIAN HÀNG",
    ctaHref: "/register/exhibitor",
    accentTone: "beige",
  },
  {
    slug: "dai-tiec-buffet-thuan-chay-40-mon",
    number: "05",
    title: "Đại tiệc Buffet Thuần chay 40 món",
    subtitle: "Hương vị xanh – Lan tỏa yêu thương",
    timeLabel: "16h00 – 20h00 | 02/01/2027",
    locationLabel: "Khuôn viên Bảo tàng Quảng Trị (Dự kiến)",
    summary:
      "Điểm hẹn ẩm thực đặc biệt của Vegan Food Fair 2027, với thực đơn dự kiến 40 món thuần chay, kết hợp nghệ thuật chế biến tinh tế và nguồn nguyên liệu địa phương.",
    description:
      "Khép lại hành trình ba ngày lễ hội bằng một đại tiệc ấm áp, nơi thực khách thưởng thức 40 món thuần chay được chuẩn bị công phu, sẻ chia niềm vui đầu năm và hướng tới trở thành sản phẩm trải nghiệm du lịch văn hóa ẩm thực đặc trưng của Quảng Trị.",
    highlights: [
      "Giá vé chính thức: 399.000 VNĐ / người.",
      "Thực đơn dự kiến 40 món thuần chay đa dạng từ khai vị, món chính đến tráng miệng.",
      "Ưu tiên nguyên liệu nông sản sạch và hương vị đặc trưng địa phương.",
      "Vé điện tử gắn mã QR riêng cho từng vé để check-in an toàn, nhanh chóng.",
    ],
    imageSrc: "/images/activity-05-buffet-40-mon.jpg",
    imageAlt: "Ảnh concept Đại tiệc Buffet Thuần chay 40 món",
    isTentative: false,
    tentativeNote:
      "Giá vé: 399.000 VNĐ / người. Chính sách vé trẻ em, sức chứa và tài khoản thanh toán chính thức sẽ được cập nhật thêm từ Ban Tổ chức.",
    ctaLabel: "ĐĂNG KÝ MUA VÉ BUFFET",
    ctaHref: "/register/buffet",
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
        activitySlug: "ao-dai-viet-sac-xuan",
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
    title: "Thông tin dự kiến: Hội chợ Ẩm thực Thuần chay — Vegan Food Fair 2027 tại Quảng Trị",
    publishedAt: "11/12/2026",
    category: "Thông báo Ban Tổ chức",
    isProvisionalNotice: true,
    excerpt:
      "Công ty TNHH TM&DV Genkan Vegan công bố khung chương trình dự kiến cho sự kiện chào đón năm mới 2027 với 05 hoạt động trọng điểm và 30 gian hàng xanh.",
    content: [
      "Hướng tới Năm Du lịch quốc gia – Quảng Trị 2027, Vegan Food Fair 2027 mang chủ đề 'Khởi đầu xanh – Lan tỏa yêu thương', dự kiến diễn ra từ ngày 31/12/2026 đến 02/01/2027 tại Bảo tàng Quảng Trị, 08 Hùng Vương, phường Đồng Hới.",
      "Sự kiện mở cửa tự do cho khách tham quan khu vực hội chợ (không bao gồm vé Đại tiệc Buffet Thuần chay 40 món và các dịch vụ có thu phí).",
      "Các hạng mục chi tiết như hồ sơ xác lập kỷ lục 10.000 chiếc bánh bột lọc thuần chay, lịch trình trình diễn Áo dài, cung đường giải chạy Quảng Trị – Bước chân xanh, giá vé buffet và danh sách đơn vị đồng hành đang được Ban Tổ chức hoàn thiện và sẽ công bố chính thức trong các bản tin tiếp theo.",
    ],
  },
  {
    slug: "mo-tiep-nhan-ho-so-dang-ky-gian-hang-xanh",
    title: "Mở tiếp nhận đăng ký gian hàng ẩm thực thuần chay & sản phẩm xanh",
    publishedAt: "11/12/2026",
    category: "Gian hàng & Đối tác",
    isProvisionalNotice: true,
    excerpt:
      "Các doanh nghiệp, cơ sở ẩm thực thuần chay và đơn vị sản xuất sản phẩm OCOP, sản phẩm xanh có thể gửi hồ sơ đăng ký gian hàng trực tuyến để Ban Tổ chức liên hệ tư vấn.",
    content: [
      "Không gian văn hóa ẩm thực thuần chay và sản phẩm xanh dự kiến quy tụ khoảng 30 gian hàng trong suốt 03 ngày lễ hội.",
      "Sau khi tiếp nhận thông tin đăng ký trực tuyến, bộ phận phụ trách của Công ty TNHH TM&DV Genkan Vegan sẽ liên hệ trực tiếp để trao đổi về điều kiện tham gia, quy chuẩn an toàn thực phẩm thuần chay và mức phí gian hàng chính thức.",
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
      "Bộ nhận diện và hình ảnh chính thức của linh vật Lộc Lọc sẽ được cập nhật trực tiếp trên website ngay khi Ban Tổ chức hoàn tất bàn giao tư liệu.",
    ],
  },
];

export const GALLERY_PREVIEW_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Không gian Lễ hội Xanh & Ẩm thực Thuần chay",
    caption: "Ảnh concept minh họa không gian cổng chào & gian hàng lễ hội",
    category: "Không gian hội chợ",
    imageSrc: "/images/gallery-01-khong-gian.jpg",
    isRealEventPhoto: false,
    aspect: "landscape",
  },
  {
    id: "gal-2",
    title: "Bánh lọc quê hương – Kết nối non sông",
    caption: "Ảnh concept minh họa hoạt động trình diễn bánh lọc thuần chay",
    category: "Hoạt động kỷ lục",
    imageSrc: "/images/gallery-02-banh-loc.jpg",
    isRealEventPhoto: false,
    aspect: "portrait",
  },
  {
    id: "gal-3",
    title: "Đại tiệc Buffet Thuần chay 40 món",
    caption: "Ảnh concept minh họa không gian ẩm thực tối 02/01/2027",
    category: "Buffet 40 món",
    imageSrc: "/images/gallery-03-buffet.jpg",
    isRealEventPhoto: false,
    aspect: "square",
  },
  {
    id: "gal-4",
    title: "Áo dài Việt – Sắc xuân quê hương",
    caption: "Ảnh concept minh họa sân khấu văn hóa nghệ thuật tối 01/01/2027",
    category: "Văn hóa nghệ thuật",
    imageSrc: "/images/gallery-04-ao-dai.jpg",
    isRealEventPhoto: false,
    aspect: "landscape",
  },
  {
    id: "gal-5",
    title: "Chương trình Yoga Cộng Đồng",
    caption: "Ảnh concept minh họa hoạt động Yoga buổi sáng 02/01/2027",
    category: "Sức khỏe cộng đồng",
    imageSrc: "/images/gallery-05-yoga.jpg",
    isRealEventPhoto: false,
    aspect: "square",
  },
  {
    id: "gal-6",
    title: "Linh vật Lộc Lọc & Du khách",
    caption: "Ảnh concept minh họa khu vực check-in cộng đồng",
    category: "Cộng đồng",
    imageSrc: "/images/gallery-06-checkin.jpg",
    isRealEventPhoto: false,
    aspect: "portrait",
  },
];
