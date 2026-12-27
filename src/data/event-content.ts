import type {
  ActivityItem,
  ExhibitorPreview,
  GalleryItem,
  ScheduleDay,
} from "@/types/event";
import { OFFICIAL_NEWS_ARTICLES } from "@/data/news";

export const EVENT_STATS = [
  {
    value: "03",
    unit: "Ngày hội chợ",
    note: "31/12/2026 – 02/01/2027",
  },
  {
    value: "30",
    unit: "Gian hàng",
    note: "Ẩm thực chay, OCOP & sản phẩm xanh",
  },
  {
    value: "Hơn 40",
    unit: "Món Buffet thuần chay",
    note: "16h00 – 20h00 | 02/01/2027",
  },
  {
    value: "07",
    unit: "Nhóm hoạt động trọng điểm",
    note: "Hội chợ vào cửa tự do",
  },
] as const;

export const EVENT_STORY = {
  eyebrow: "Khởi đầu xanh – Lan tỏa yêu thương",
  title: "Hòa bình bắt đầu từ những lựa chọn xanh",
  paragraphs: [
    "Hội chợ Ẩm thực Thuần chay — VEGAN FOOD FAIR 2027 do Công ty TNHH TM&DV Genkan Vegan tổ chức và phối hợp cùng Thiện Nguyện Vegan Group, mang thông điệp chính 'Hòa bình bắt đầu từ những lựa chọn xanh' cùng tinh thần 'Ăn thuần chay – Tạo hòa bình'.",
    "Trong ba ngày diễn ra từ 31/12/2026 đến 02/01/2027 tại Bảo tàng Quảng Trị – 08 Hùng Vương, phường Đồng Hới, tỉnh Quảng Trị, người dân và du khách được vào cửa tự do để khám phá 30 gian hàng ẩm thực chay, sản phẩm xanh, OCOP và 07 nhóm hoạt động văn hóa – kỷ lục ẩm thực – thiện nguyện – cộng đồng.",
    "Riêng Đại tiệc Buffet Thuần chay — hơn 40 món diễn ra từ 16h00 – 20h00 ngày 02/01/2027 áp dụng vé đăng ký riêng (Người lớn 129.000 VNĐ, Trẻ em 59.000 VNĐ; hiện có thông báo ưu đãi Mua 5 tặng 1 đến hết ngày 30/12/2026).",
  ],
};

export const FEATURED_ACTIVITIES: ActivityItem[] = [
  {
    slug: "khong-gian-am-thuc-va-san-pham-xanh",
    number: "01",
    title: "30 Gian hàng Ẩm thực xanh",
    subtitle: "Ẩm thực thuần chay • Sản phẩm xanh • OCOP • Đặc sản vùng miền",
    timeLabel: "31/12/2026 – 02/01/2027 • Vào cửa tự do",
    locationLabel: "Bảo tàng Quảng Trị – 08 Hùng Vương, Đồng Hới",
    summary:
      "Khám phá không gian ẩm thực và sản phẩm xanh, nơi kết nối các thương hiệu, những món chay đa dạng và giá trị đặc sản địa phương.",
    description:
      "Không gian hội chợ quy mô 30 gian hàng mở cửa tự do suốt 03 ngày lễ hội, hội tụ ẩm thực thuần chay, sản phẩm xanh thân thiện môi trường, sản phẩm OCOP và đặc sản vùng miền Quảng Trị.",
    highlights: [
      "Ẩm thực thuần chay đa dạng hương vị.",
      "Sản phẩm xanh thân thiện với môi trường.",
      "Sản phẩm OCOP đạt chuẩn địa phương.",
      "Đặc sản vùng miền Quảng Trị và giao lưu thương hiệu.",
    ],
    imageSrc: "/images/activity-04-gian-hang.jpg",
    imageAlt: "30 gian hàng ẩm thực thuần chay, sản phẩm xanh và OCOP tại Đồng Hới",
    isTentative: false,
    ctaLabel: "Xem danh sách gian hàng",
    ctaHref: "/gian-hang",
    accentTone: "ivory",
  },
  {
    slug: "ao-dai-doan-trang",
    number: "02",
    title: "Sắc màu văn hóa Việt",
    subtitle: "Văn nghệ dân tộc • Trình diễn áo dài Đoan Trang • Thắp sáng hồn Việt",
    timeLabel: "Ngày 31/12/2026 • Lịch giờ chi tiết cập nhật sau",
    locationLabel: "Sân khấu chính 8m × 5m – Bảo tàng Quảng Trị",
    summary:
      "Tôn vinh nét đẹp văn hóa truyền thống Việt Nam thông qua các chương trình nghệ thuật và trình diễn áo dài.",
    description:
      "Đêm văn hóa bản sắc với sự góp mặt của các tiết mục văn nghệ dân tộc, phần trình diễn áo dài do nghệ nhân, nhà thiết kế Nguyễn Thị Đoan Trang thực hiện và nghi thức Thắp sáng hồn Việt.",
    highlights: [
      "Biểu diễn văn nghệ dân tộc đậm đà bản sắc.",
      "Trình diễn áo dài Đoan Trang (NTK Nguyễn Thị Đoan Trang).",
      "Nghi thức Thắp sáng hồn Việt trong ngày 31/12/2026.",
    ],
    imageSrc: "/images/activity-02-ao-dai.jpg",
    imageAlt: "Sắc màu văn hóa Việt — Trình diễn áo dài Đoan Trang tại lễ hội",
    isTentative: true,
    tentativeNote:
      "Lịch giờ chi tiết từng tiết mục và danh mục bộ sưu tập sẽ được Ban Tổ chức cập nhật chính thức.",
    ctaLabel: "Xem chi tiết",
    ctaHref: "/hoat-dong/ao-dai-doan-trang",
    accentTone: "beige",
  },
  {
    slug: "banh-mi-yeu-thuong",
    number: "03",
    title: "Lan tỏa yêu thương",
    subtitle: "Bánh mì yêu thương • Hoạt động thiện nguyện • Trao lộc đầu năm",
    timeLabel: "Trong khuôn khổ lễ hội • Lịch giờ chi tiết cập nhật sau",
    locationLabel: "Khuôn viên Bảo tàng Quảng Trị – 08 Hùng Vương",
    summary:
      "Lan tỏa tinh thần sẻ chia thông qua các hoạt động thiện nguyện và những món quà đầu năm đầy ý nghĩa.",
    description:
      "Nhóm hoạt động thiện nguyện phối hợp cùng Thiện Nguyện Vegan Group mang đến Bánh mì yêu thương, các hoạt động thiện nguyện cộng đồng và Trao lộc đầu năm.",
    highlights: [
      "Hoạt động thiện nguyện Bánh mì yêu thương.",
      "Các chương trình thiện nguyện gắn kết cộng đồng.",
      "Trao lộc đầu năm gửi gắm bình an.",
    ],
    imageSrc: "/images/gallery-06-checkin.jpg",
    imageAlt: "Hoạt động thiện nguyện Bánh mì yêu thương và Trao lộc đầu năm",
    isTentative: true,
    tentativeNote:
      "Ngày giờ cụ thể của hoạt động Bánh mì yêu thương và Trao lộc đầu năm đang chờ Ban Tổ chức công bố chi tiết.",
    ctaLabel: "Xem chi tiết",
    ctaHref: "/hoat-dong/banh-mi-yeu-thuong",
    accentTone: "ivory",
  },
  {
    slug: "gian-bep-xanh",
    number: "04",
    title: "Kết nối cộng đồng",
    subtitle: "Workshop Gian bếp xanh • Chế biến món chay • Vẽ tranh vì hòa bình",
    timeLabel: "Trong khuôn khổ lễ hội • Vẽ tranh ngày 01/01/2027",
    locationLabel: "Khu vực cộng đồng – Bảo tàng Quảng Trị",
    summary:
      "Không gian trải nghiệm, giao lưu và sáng tạo dành cho cộng đồng, hướng đến những lựa chọn thân thiện với thiên nhiên và tinh thần hòa bình.",
    description:
      "Kết nối người tham dự thông qua Workshop Gian bếp xanh, trải nghiệm chế biến món ăn thuần chay và không gian sáng tạo cộng đồng Vẽ tranh vì hòa bình ngày 01/01/2027.",
    highlights: [
      "Workshop Gian bếp xanh & trải nghiệm chế biến món chay.",
      "Giao lưu ẩm thực thực vật thân thiện môi trường.",
      "Vẽ tranh vì hòa bình ngày 01/01/2027.",
    ],
    imageSrc: "/images/gallery-03-buffet.jpg",
    imageAlt: "Workshop Gian bếp xanh và Vẽ tranh vì hòa bình kết nối cộng đồng",
    isTentative: true,
    tentativeNote:
      "Lịch giờ chi tiết Workshop Gian bếp xanh sẽ được Ban Tổ chức cập nhật khi chốt chương trình.",
    ctaLabel: "Xem chi tiết",
    ctaHref: "/hoat-dong/gian-bep-xanh",
    accentTone: "beige",
  },
  {
    slug: "danh-thuc-sinh-khi",
    number: "05",
    title: "Workshop Đánh thức sinh khí",
    subtitle: "Dinh dưỡng và vận động • Ngày 02/01/2027 • Tham gia miễn phí",
    timeLabel: "Ngày 02/01/2027 • Tham gia miễn phí",
    locationLabel: "Bảo tàng Quảng Trị – 08 Hùng Vương, Đồng Hới",
    summary:
      "Không gian giao lưu về dinh dưỡng thuần thực vật và vận động cộng đồng, kết hợp hoạt động Yoga cộng đồng theo lịch trình ngày 02/01/2027.",
    description:
      "Workshop Đánh thức sinh khí mở cửa tham gia miễn phí trong ngày 02/01/2027, giới thiệu nội dung dinh dưỡng, vận động và hoạt động Yoga cộng đồng.",
    highlights: [
      "Chủ đề dinh dưỡng và vận động lành mạnh.",
      "Diễn ra vào ngày 02/01/2027 (lịch giờ chi tiết cập nhật sau).",
      "Tham gia miễn phí, gắn kết cùng Yoga cộng đồng.",
    ],
    imageSrc: "/images/activity-03-yoga.jpg",
    imageAlt: "Workshop Đánh thức sinh khí và Yoga cộng đồng ngày 02/01/2027",
    isTentative: true,
    tentativeNote:
      "Lịch giờ cụ thể và diễn giả hướng dẫn sẽ được Ban Tổ chức thông báo chính thức.",
    ctaLabel: "Xem chi tiết",
    ctaHref: "/hoat-dong/danh-thuc-sinh-khi",
    accentTone: "ivory",
  },
  {
    slug: "dai-tiec-buffet-thuan-chay-40-mon",
    number: "06",
    title: "Đại tiệc Buffet Thuần chay",
    subtitle: "Hơn 40 món thuần chay • 16h00 – 20h00 | 02/01/2027",
    timeLabel: "16h00 – 20h00 | Thứ Bảy, 02/01/2027",
    locationLabel: "Bảo tàng Quảng Trị – 08 Hùng Vương, Đồng Hới",
    summary:
      "Đại tiệc Buffet Thuần chay hơn 40 món đặc sắc. Đăng ký vé riêng: Người lớn 129.000đ (cao từ 1,3m trở lên), Trẻ em 59.000đ (từ đủ 3 tuổi, cao dưới 1,3m).",
    description:
      "Chương trình ẩm thực đặc biệt diễn ra từ 16h00 – 20h00 ngày 02/01/2027 với thực đơn hơn 40 món thuần chay phong phú từ khai vị, món chính, món nước, nước uống đến tráng miệng.",
    highlights: [
      "Hơn 40 món thuần chay (bảng thực đơn in chi tiết 41 mục).",
      "Khung giờ chính thức: 16h00 – 20h00 ngày 02/01/2027.",
      "Giá vé người lớn 129.000đ • Giá vé trẻ em 59.000đ.",
      "Đăng ký vé riêng; ưu đãi Mua 5 tặng 1 đến hết 30/12/2026.",
    ],
    imageSrc: "/images/activity-05-buffet-40-mon.jpg",
    imageAlt: "Đại tiệc Buffet Thuần chay hơn 40 món tại Vegan Food Fair 2027",
    isTentative: false,
    ctaLabel: "Xem chi tiết",
    ctaHref: "/buffet-thuan-chay",
    accentTone: "forest",
  },
  {
    slug: "ky-luc-ban-do-viet-nam-bang-banh-loc-chay",
    number: "07",
    title: "Bản đồ Việt Nam bằng Bánh Lọc Chay",
    subtitle: "Kỷ lục ẩm thực • Hương vị quê Việt • Kết nối văn hóa & lối sống xanh",
    timeLabel: "Trong khuôn khổ lễ hội (31/12/2026 – 02/01/2027) • Lịch giờ chi tiết cập nhật sau",
    locationLabel: "Khuôn viên Bảo tàng Quảng Trị – 08 Hùng Vương, Đồng Hới",
    summary:
      "Hoạt động kỷ lục ẩm thực được Ban Tổ chức xác nhận khôi phục: trình diễn mô hình Bản đồ Việt Nam tạo hình từ bánh lọc chay — tôn vinh hương vị quê Việt và thông điệp sống xanh.",
    description:
      "Tác phẩm Bản đồ Việt Nam bằng Bánh Lọc Chay kết nối tinh hoa ẩm thực truyền thống miền Trung với hình tượng di sản quê hương (Bình Quan), lan tỏa thông điệp kết nối văn hóa và lối sống thuần chay.",
    highlights: [
      "Hoạt động kỷ lục ẩm thực được Ban Tổ chức xác nhận triển khai chính thức.",
      "Tôn vinh Bánh lọc chay — Hương vị quê Việt trong không gian lễ hội.",
      "Kết nối văn hóa, ẩm thực và lối sống xanh tại Bảo tàng Quảng Trị.",
    ],
    imageSrc: "/images/banh-loc-ban-do-viet-nam.webp",
    imageAlt:
      "Kỷ lục ẩm thực Bản đồ Việt Nam bằng Bánh Lọc Chay tại Hội chợ Ẩm thực Thuần chay 2027",
    isTentative: true,
    tentativeNote:
      "Khung giờ trình diễn cụ thể, số lượng bánh lọc và thông tin chi tiết xác lập kỷ lục sẽ được Ban Tổ chức cập nhật theo lịch chi tiết.",
    ctaLabel: "Xem chi tiết",
    ctaHref: "/hoat-dong/ky-luc-ban-do-viet-nam-bang-banh-loc-chay",
    accentTone: "ivory",
  },
];

export const SCHEDULE_DAYS: ScheduleDay[] = [
  {
    dateKey: "2026-12-31",
    dateLabel: "31/12/2026",
    dayNumberLabel: "Thứ Năm",
    themeName: "GIEO MẦM",
    themeTitle: "THỨ NĂM — 31/12/2026",
    themeSubtitle: "Chủ đề: GIEO MẦM",
    slots: [
      {
        id: "d1-1",
        startTime: "",
        endTime: "",
        time: "Lịch chi tiết sẽ được ban tổ chức cập nhật",
        title: "Khai mạc hội chợ",
        description:
          "Nghi thức khai mạc Hội chợ Ẩm thực Thuần chay — Vegan Food Fair 2027 tại Bảo tàng Quảng Trị.",
        location: "Bảo tàng Quảng Trị – 08 Hùng Vương, Đồng Hới",
        category: "Nghi thức",
        isTentative: true,
        imageSrc: "/images/gallery-01-khong-gian.jpg",
      },
      {
        id: "d1-2",
        startTime: "",
        endTime: "",
        time: "Lịch chi tiết sẽ được ban tổ chức cập nhật",
        title: "Biểu diễn văn hóa nghệ thuật",
        description:
          "Chương trình văn nghệ dân tộc chào đón năm mới 2027.",
        location: "Sân khấu chính 8m × 5m – Bảo tàng Quảng Trị",
        category: "Văn hóa nghệ thuật",
        isTentative: true,
        activitySlug: "ao-dai-doan-trang",
        imageSrc: "/images/story-quang-tri.jpg",
      },
      {
        id: "d1-3",
        startTime: "",
        endTime: "",
        time: "Lịch chi tiết sẽ được ban tổ chức cập nhật",
        title: "Trình diễn áo dài",
        description:
          "Chương trình trình diễn áo dài Đoan Trang tôn vinh sắc màu văn hóa Việt.",
        location: "Sân khấu chính 8m × 5m – Bảo tàng Quảng Trị",
        category: "Sắc màu văn hóa Việt",
        isTentative: true,
        registrationHref: "/hoat-dong/ao-dai-doan-trang",
        registrationLabel: "Xem hồ sơ Áo dài",
        imageSrc: "/images/activity-02-ao-dai.jpg",
      },
      {
        id: "d1-4",
        startTime: "",
        endTime: "",
        time: "Trong ngày 31/12/2026 • Vào cửa tự do",
        title: "Không gian ẩm thực xanh",
        description:
          "Mở cửa 30 gian hàng ẩm thực thuần chay, sản phẩm xanh, OCOP và đặc sản vùng miền.",
        location: "Khuôn viên Bảo tàng Quảng Trị – 08 Hùng Vương",
        category: "30 Gian hàng xanh",
        isTentative: false,
        registrationHref: "/so-do-hoi-cho",
        registrationLabel: "Xem sơ đồ hội chợ",
        imageSrc: "/images/activity-04-gian-hang.jpg",
      },
    ],
  },
  {
    dateKey: "2027-01-01",
    dateLabel: "01/01/2027",
    dayNumberLabel: "Thứ Sáu",
    themeName: "LAN TỎA",
    themeTitle: "THỨ SÁU — 01/01/2027",
    themeSubtitle: "Chủ đề: LAN TỎA",
    slots: [
      {
        id: "d2-1",
        startTime: "",
        endTime: "",
        time: "Lịch chi tiết sẽ được ban tổ chức cập nhật",
        title: "Hoạt động thiện nguyện",
        description:
          "Các hoạt động thiện nguyện phối hợp cùng Thiện Nguyện Vegan Group lan tỏa tinh thần sẻ chia.",
        location: "Bảo tàng Quảng Trị – 08 Hùng Vương, Đồng Hới",
        category: "Lan tỏa yêu thương",
        isTentative: true,
        registrationHref: "/hoat-dong/banh-mi-yeu-thuong",
        registrationLabel: "Xem chi tiết",
        imageSrc: "/images/gallery-06-checkin.jpg",
      },
      {
        id: "d2-2",
        startTime: "",
        endTime: "",
        time: "Lịch chi tiết sẽ được ban tổ chức cập nhật",
        title: "Vẽ tranh vì hòa bình",
        description:
          "Hoạt động hội họa cộng đồng lan tỏa thông điệp 'Hòa bình bắt đầu từ những lựa chọn xanh'.",
        location: "Không gian cộng đồng – Bảo tàng Quảng Trị",
        category: "Kết nối cộng đồng",
        isTentative: true,
        registrationHref: "/hoat-dong/ve-tranh-vi-hoa-binh",
        registrationLabel: "Xem chi tiết",
        imageSrc: "/images/gallery-06-checkin.jpg",
      },
      {
        id: "d2-3",
        startTime: "",
        endTime: "",
        time: "Trong ngày 01/01/2027",
        title: "Kết nối cộng đồng",
        description:
          "Không gian trải nghiệm, giao lưu ẩm thực xanh và gắn kết cộng đồng ngày đầu năm mới.",
        location: "Bảo tàng Quảng Trị – 08 Hùng Vương, Đồng Hới",
        category: "Cộng đồng",
        isTentative: true,
        registrationHref: "/hoat-dong/gian-bep-xanh",
        registrationLabel: "Xem chi tiết",
        imageSrc: "/images/gallery-03-buffet.jpg",
      },
    ],
  },
  {
    dateKey: "2027-01-02",
    dateLabel: "02/01/2027",
    dayNumberLabel: "Thứ Bảy",
    themeName: "KẾT NỐI",
    themeTitle: "THỨ BẢY — 02/01/2027",
    themeSubtitle: "Chủ đề: KẾT NỐI",
    slots: [
      {
        id: "d3-1",
        startTime: "",
        endTime: "",
        time: "Lịch chi tiết sẽ được ban tổ chức cập nhật",
        title: "Yoga cộng đồng",
        description:
          "Hoạt động Yoga cộng đồng hưởng ứng lối sống lành mạnh và kết nối năng lượng tích cực.",
        location: "Bảo tàng Quảng Trị – 08 Hùng Vương, Đồng Hới",
        category: "Sức khỏe cộng đồng",
        isTentative: true,
        imageSrc: "/images/activity-03-yoga.jpg",
      },
      {
        id: "d3-2",
        startTime: "",
        endTime: "",
        time: "Lịch chi tiết sẽ được ban tổ chức cập nhật",
        title: "Workshop Đánh thức sinh khí",
        description:
          "Workshop dinh dưỡng và vận động ngày 02/01/2027 — tham gia miễn phí.",
        location: "Bảo tàng Quảng Trị – 08 Hùng Vương, Đồng Hới",
        category: "Workshop",
        isTentative: true,
        registrationHref: "/hoat-dong/danh-thuc-sinh-khi",
        registrationLabel: "Xem chi tiết",
        imageSrc: "/images/story-quang-tri.jpg",
      },
      {
        id: "d3-3",
        startTime: "16:00",
        endTime: "20:00",
        time: "16:00 – 20:00 (Đã xác nhận)",
        title: "Đại tiệc Buffet Thuần chay",
        description:
          "Hơn 40 món thuần chay. Vé Người lớn 129.000 VNĐ • Vé Trẻ em 59.000 VNĐ (đăng ký vé riêng).",
        location: "Bảo tàng Quảng Trị – 08 Hùng Vương, Đồng Hới",
        category: "Buffet hơn 40 món",
        isTentative: false,
        registrationHref: "/dat-ve",
        registrationLabel: "Đặt vé Buffet",
        imageSrc: "/images/activity-05-buffet-40-mon.jpg",
      },
      {
        id: "d3-4",
        startTime: "",
        endTime: "",
        time: "Lịch chi tiết sẽ được ban tổ chức cập nhật",
        title: "Bế mạc hội chợ",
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
    name: "Ẩm thực thuần chay",
    countLabel: "Thuộc quy mô 30 gian hàng",
    description:
      "Các món ăn thuần chay đặc sắc, bánh truyền thống, món ăn đường phố lành mạnh và đồ uống thực vật.",
  },
  {
    id: "cat-2",
    name: "OCOP & Đặc sản địa phương",
    countLabel: "Thuộc quy mô 30 gian hàng",
    description:
      "Nông sản sạch, đặc sản vùng miền, sản phẩm OCOP đạt chuẩn và chế biến từ nguyên liệu Quảng Trị.",
  },
  {
    id: "cat-3",
    name: "Sản phẩm xanh",
    countLabel: "Thuộc quy mô 30 gian hàng",
    description:
      "Sản phẩm sinh thái, bao bì thân thiện môi trường, mỹ phẩm thiên nhiên và thủ công mỹ nghệ bền vững.",
  },
];

export const EXHIBITOR_PREVIEW_SLOTS: ExhibitorPreview[] = [
  {
    id: "ex-slot-1",
    name: "Gian hàng Ẩm thực Thuần chay",
    category: "Ẩm thực thuần chay",
    description:
      "Danh sách đơn vị tham gia chính thức đang được Ban Tổ chức cập nhật theo mốc chốt 27/12/2026.",
    boothLabel: "Gian 3m × 3m",
    isProvisionalSlot: true,
  },
  {
    id: "ex-slot-2",
    name: "Gian hàng OCOP & Đặc sản địa phương",
    category: "OCOP",
    description:
      "Tôn vinh nông sản Quảng Trị, đặc sản vùng miền và sản phẩm OCOP tiêu biểu.",
    boothLabel: "Gian 3m × 3m",
    isProvisionalSlot: true,
  },
  {
    id: "ex-slot-3",
    name: "Gian hàng Sản phẩm xanh",
    category: "Sản phẩm xanh",
    description:
      "Các giải pháp tiêu dùng bền vững và sản phẩm thân thiện môi trường.",
    boothLabel: "Gian 3m × 3m",
    isProvisionalSlot: true,
  },
];

export const NEWS_ARTICLES = OFFICIAL_NEWS_ARTICLES;

export const GALLERY_PREVIEW_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Không gian Hội chợ & Gian hàng 3m × 3m",
    caption: "Ảnh concept minh họa trước sự kiện — không phải ảnh chụp thực tế 2027.",
    category: "Công tác chuẩn bị",
    imageSrc: "/images/gallery-01-khong-gian.jpg",
    isRealEventPhoto: false,
    aspect: "landscape",
  },
  {
    id: "gal-banh-loc-map",
    title: "Kỷ lục ẩm thực Bản đồ Việt Nam bằng Bánh Lọc Chay",
    caption: "Ảnh phối cảnh mô hình từ Ban Tổ chức cho hoạt động Kỷ lục ẩm thực Bản đồ Việt Nam bằng Bánh Lọc Chay.",
    category: "Ẩm thực",
    imageSrc: "/images/banh-loc-ban-do-viet-nam.webp",
    isRealEventPhoto: false,
    aspect: "landscape",
  },
  {
    id: "gal-2",
    title: "Đại tiệc Buffet Thuần chay hơn 40 món",
    caption: "Ảnh concept minh họa trước sự kiện — mâm tiệc chay đa dạng món.",
    category: "Ẩm thực",
    imageSrc: "/images/gallery-03-buffet.jpg",
    isRealEventPhoto: false,
    aspect: "square",
  },
  {
    id: "gal-3",
    title: "Mâm tiệc & Bố trí món Buffet thuần chay",
    caption: "Ảnh concept minh họa trước sự kiện — không gian ẩm thực thuần chay.",
    category: "Ẩm thực",
    imageSrc: "/images/activity-05-buffet-40-mon.jpg",
    isRealEventPhoto: false,
    aspect: "landscape",
  },
  {
    id: "gal-4",
    title: "Sắc màu văn hóa Việt — Trình diễn áo dài",
    caption: "Ảnh concept minh họa trước sự kiện — trình diễn áo dài truyền thống.",
    category: "Văn hóa nghệ thuật",
    imageSrc: "/images/gallery-04-ao-dai.jpg",
    isRealEventPhoto: false,
    aspect: "landscape",
  },
  {
    id: "gal-5",
    title: "Yoga cộng đồng & Đánh thức sinh khí",
    caption: "Ảnh concept minh họa trước sự kiện — hoạt động vận động cộng đồng.",
    category: "Hoạt động cộng đồng",
    imageSrc: "/images/gallery-05-yoga.jpg",
    isRealEventPhoto: false,
    aspect: "square",
  },
  {
    id: "gal-6",
    title: "Hoạt động thiện nguyện & Vẽ tranh vì hòa bình",
    caption: "Ảnh concept minh họa trước sự kiện — lan tỏa tinh thần sẻ chia.",
    category: "Hoạt động cộng đồng",
    imageSrc: "/images/gallery-06-checkin.jpg",
    isRealEventPhoto: false,
    aspect: "portrait",
  },
];
