export interface ActivityProfile {
  slug:
    | "ao-dai-doan-trang"
    | "banh-mi-yeu-thuong"
    | "gian-bep-xanh"
    | "ve-tranh-vi-hoa-binh"
    | "danh-thuc-sinh-khi"
    | "ky-luc-ban-do-viet-nam-bang-banh-loc-chay";
  eyebrow: string;
  title: string;
  subtitle: string;
  dateNote: string;
  location: string;
  isFreeAdmission: boolean;
  isTentative: boolean;
  pendingNote: string;
  imageSrc: string;
  imageAlt: string;
  overview: string[];
  confirmedPoints: string[];
  relatedSlugs: string[];
  metaTitle: string;
  metaDescription: string;
}

export const ACTIVITY_PROFILES: ActivityProfile[] = [
  {
    slug: "ao-dai-doan-trang",
    eyebrow: "Sắc màu văn hóa Việt • Ngày 31/12/2026",
    title: "Áo dài Đoan Trang & Sắc màu văn hóa Việt",
    subtitle:
      "Trình diễn áo dài truyền thống, văn nghệ dân tộc và nghi thức Thắp sáng hồn Việt",
    dateNote: "Ngày 31/12/2026 (Lịch giờ chi tiết sẽ được Ban Tổ chức cập nhật)",
    location: "Sân khấu chính 8m × 5m — Bảo tàng Quảng Trị, 08 Hùng Vương, Đồng Hới",
    isFreeAdmission: true,
    isTentative: true,
    pendingNote:
      "Thông tin tiểu sử, danh hiệu, bộ sưu tập và hình ảnh chính thức của nghệ nhân, nhà thiết kế Nguyễn Thị Đoan Trang sẽ chỉ được công bố thêm sau khi có xác nhận từ Ban Tổ chức.",
    imageSrc: "/images/activity-02-ao-dai.jpg",
    imageAlt:
      "Ảnh concept minh họa trình diễn Áo dài Đoan Trang trong chương trình Sắc màu văn hóa Việt",
    overview: [
      "Trong khuôn khổ Ngày 01 – Gieo Mầm (31/12/2026), chương trình Sắc màu văn hóa Việt là điểm nhấn nghệ thuật trong Lễ Khai Mạc Hội chợ Ẩm thực Thuần chay — Vegan Food Fair 2027 tại Bảo tàng Quảng Trị.",
      "Chương trình nổi bật với các tiết mục nghệ thuật chào mừng (18h00), phần trình diễn áo dài tôn vinh bản sắc văn hóa Việt (18h35) và Nghi thức Thắp sáng thịnh vượng — hoạt động trình diễn mô hình bánh bột lọc lúc 18h45.",
      "Không gian trình diễn kết nối vẻ đẹp thanh lịch của tà áo dài Việt Nam với thông điệp sống xanh 'Hòa bình bắt đầu từ những lựa chọn xanh'.",
    ],
    confirmedPoints: [
      "Thuộc nhóm Hoạt động 02 — Sắc màu văn hóa Việt.",
      "18h00: Nghệ thuật chào mừng • 18h15: Phần lễ và phát biểu.",
      "18h35: Trình diễn áo dài — Tôn vinh bản sắc văn hóa Việt.",
      "18h45: Nghi thức Thắp sáng thịnh vượng (hoạt động mô hình bánh bột lọc).",
    ],
    relatedSlugs: ["ky-luc-ban-do-viet-nam-bang-banh-loc-chay", "banh-mi-yeu-thuong"],
    metaTitle: "Áo dài Đoan Trang — Sắc màu văn hóa Việt | Vegan Food Fair 2027",
    metaDescription:
      "Tìm hiểu hoạt động Trình diễn áo dài Đoan Trang (NTK Nguyễn Thị Đoan Trang), Văn nghệ dân tộc và Thắp sáng hồn Việt ngày 31/12/2026 tại Đồng Hới.",
  },
  {
    slug: "banh-mi-yeu-thuong",
    eyebrow: "Lan tỏa yêu thương • Hoạt động thiện nguyện",
    title: "Bánh mì yêu thương & Trao lộc đầu năm",
    subtitle: "Hoạt động thiện nguyện lan tỏa tinh thần sẻ chia cộng đồng",
    dateNote: "Trong khuôn khổ lễ hội (Lịch ngày giờ chi tiết chờ Ban Tổ chức công bố)",
    location: "Bảo tàng Quảng Trị – 08 Hùng Vương, Đồng Hới",
    isFreeAdmission: true,
    isTentative: true,
    pendingNote:
      "Số lượng phần quà, giá trị quà tặng, đối tượng tiếp nhận hoặc hình thức tài trợ chưa được công bố chính thức và sẽ chỉ cập nhật khi có xác nhận từ Ban Tổ chức.",
    imageSrc: "/images/activity-banh-mi-yeu-thuong.webp",
    imageAlt:
      "Ảnh minh họa hoạt động thiện nguyện Bánh mì yêu thương tại Vegan Food Fair 2027",
    overview: [
      "Thuộc nhóm Hoạt động 03 — Lan tỏa yêu thương, chương trình Bánh mì yêu thương kết hợp cùng hoạt động thiện nguyện và Trao lộc đầu năm thể hiện rõ chủ đề 'Khởi đầu xanh – Lan tỏa yêu thương' của lễ hội.",
      "Hoạt động có sự phối hợp của Thiện Nguyện Vegan Group cùng Công ty TNHH TM&DV Genkan Vegan nhằm lan tỏa tinh thần tương thân tương ái và lối sống thuần thực vật đầy nhân văn.",
      "Lịch tổ chức chi tiết sẽ được cập nhật công khai trên trang Lịch trình ngay khi Ban Tổ chức chốt phương án triển khai.",
    ],
    confirmedPoints: [
      "Thuộc nhóm Hoạt động 03 — Lan tỏa yêu thương.",
      "Bao gồm: Bánh mì yêu thương, Hoạt động thiện nguyện và Trao lộc đầu năm.",
      "Lan tỏa tinh thần sẻ chia nhân dịp năm mới 2027.",
    ],
    relatedSlugs: ["ve-tranh-vi-hoa-binh", "gian-bep-xanh"],
    metaTitle: "Bánh mì yêu thương & Hoạt động thiện nguyện | Vegan Food Fair 2027",
    metaDescription:
      "Giới thiệu hoạt động thiện nguyện Bánh mì yêu thương và Trao lộc đầu năm thuộc nhóm Lan tỏa yêu thương tại Hội chợ Ẩm thực Thuần chay 2027.",
  },
  {
    slug: "gian-bep-xanh",
    eyebrow: "Kết nối cộng đồng • Trải nghiệm ẩm thực",
    title: "Workshop Gian bếp xanh",
    subtitle: "Trải nghiệm chế biến món chay và giao lưu ẩm thực cộng đồng",
    dateNote: "Trong khuôn khổ lễ hội (Lịch ngày giờ chi tiết chờ Ban Tổ chức công bố)",
    location: "Khuôn viên Bảo tàng Quảng Trị – 08 Hùng Vương, Đồng Hới",
    isFreeAdmission: true,
    isTentative: true,
    pendingNote:
      "Thời gian cụ thể và thông tin người hướng dẫn Workshop Gian bếp xanh sẽ được Ban Tổ chức cập nhật khi xác nhận chính thức.",
    imageSrc: "/images/activity-gian-bep-xanh.webp",
    imageAlt:
      "Ảnh minh họa trải nghiệm chế biến món chay tại Workshop Gian bếp xanh",
    overview: [
      "Workshop Gian bếp xanh thuộc nhóm Hoạt động 04 — Kết nối cộng đồng, mang đến không gian trải nghiệm thực tế việc chế biến các món ăn thuần chay thanh đạm, gần gũi.",
      "Người tham dự có dịp giao lưu ẩm thực, trao đổi kinh nghiệm lựa chọn nguyên liệu xanh và cùng hướng tới thói quen ăn uống thân thiện với môi trường.",
    ],
    confirmedPoints: [
      "Thuộc nhóm Hoạt động 04 — Kết nối cộng đồng.",
      "Trải nghiệm chế biến món chay từ nguyên liệu thực vật.",
      "Không gian giao lưu ẩm thực và kết nối cộng đồng yêu sống xanh.",
    ],
    relatedSlugs: ["ve-tranh-vi-hoa-binh", "danh-thuc-sinh-khi"],
    metaTitle: "Workshop Gian bếp xanh — Trải nghiệm chế biến món chay 2027",
    metaDescription:
      "Tham gia Workshop Gian bếp xanh thuộc Hội chợ Ẩm thực Thuần chay 2027 tại Đồng Hới để trải nghiệm chế biến món chay và giao lưu ẩm thực.",
  },
  {
    slug: "ve-tranh-vi-hoa-binh",
    eyebrow: "Kết nối cộng đồng • Ngày 01/01/2027",
    title: "Vẽ tranh Vì Hòa Bình",
    subtitle: "Hoạt động hội họa cộng đồng lan tỏa thông điệp hòa bình",
    dateNote: "Ngày 01/01/2027 (Lịch giờ chi tiết sẽ được Ban Tổ chức cập nhật)",
    location: "Bảo tàng Quảng Trị – 08 Hùng Vương, Đồng Hới",
    isFreeAdmission: true,
    isTentative: true,
    pendingNote:
      "Hình thức tổ chức chi tiết và khung giờ cụ thể của hoạt động Vẽ tranh vì hòa bình sẽ được Ban Tổ chức thông báo trực tiếp tại lễ hội.",
    imageSrc: "/images/activity-ve-tranh-hoa-binh.webp",
    imageAlt:
      "Ảnh minh họa hoạt động cộng đồng Vẽ tranh Vì Hòa Bình tại Bảo tàng Quảng Trị",
    overview: [
      "Diễn ra vào ngày đầu năm mới 01/01/2027 trong khuôn khổ Ngày 02 – Lan Tỏa, hoạt động Vẽ tranh vì hòa bình là không gian hội họa cộng đồng mở dành cho người dân, trẻ em và du khách.",
      "Hoạt động gửi gắm trọn vẹn thông điệp 'Hòa bình bắt đầu từ những lựa chọn xanh' và 'Ăn thuần chay – Tạo hòa bình', kết nối yêu thương qua nghệ thuật hội họa.",
    ],
    confirmedPoints: [
      "Hoạt động hội họa cộng đồng diễn ra ngày 01/01/2027.",
      "Lan tỏa thông điệp hòa bình và kết nối yêu thương.",
      "Thuộc nhóm Hoạt động 04 — Kết nối cộng đồng.",
    ],
    relatedSlugs: ["gian-bep-xanh", "banh-mi-yeu-thuong"],
    metaTitle: "Vẽ tranh Vì Hòa Bình — Ngày 01/01/2027 | Vegan Food Fair 2027",
    metaDescription:
      "Hoạt động hội họa cộng đồng Vẽ tranh Vì Hòa Bình ngày 01/01/2027 tại Bảo tàng Quảng Trị, lan tỏa thông điệp sống xanh và kết nối yêu thương.",
  },
  {
    slug: "danh-thuc-sinh-khi",
    eyebrow: "Hoạt động 05 • Ngày 02/01/2027 • Tham gia miễn phí",
    title: "Workshop Đánh thức sinh khí",
    subtitle: "Dinh dưỡng và vận động cùng hoạt động Yoga cộng đồng",
    dateNote: "Ngày 02/01/2027 • Tham gia miễn phí (Lịch giờ chi tiết cập nhật sau)",
    location: "Bảo tàng Quảng Trị – 08 Hùng Vương, Đồng Hới",
    isFreeAdmission: true,
    isTentative: true,
    pendingNote:
      "Lịch giờ chi tiết, thông tin diễn giả/huấn luyện viên và quy trình đăng ký (nếu có) sẽ chỉ được công bố sau khi Ban Tổ chức xác nhận chính thức.",
    imageSrc: "/images/activity-danh-thuc-sinh-khi.webp",
    imageAlt:
      "Ảnh minh họa Workshop Đánh thức sinh khí và Yoga cộng đồng ngày 02/01/2027",
    overview: [
      "Workshop Đánh thức sinh khí nằm trong chương trình Ngày 03 – Kết Nối (02/01/2027), tập trung vào chủ đề dinh dưỡng và vận động trong không gian mở tại Bảo tàng Quảng Trị.",
      "Chương trình kết hợp giới thiệu hoạt động Yoga cộng đồng theo lịch trình ngày 02/01/2027, mở cửa tham gia miễn phí cho người dân và du khách yêu thích lối sống năng động, hài hòa với thiên nhiên.",
    ],
    confirmedPoints: [
      "Chủ đề: Dinh dưỡng và vận động.",
      "Thời gian: Ngày 02/01/2027 (chưa chốt khung giờ cụ thể).",
      "Tham gia miễn phí, gắn kết cùng hoạt động Yoga cộng đồng theo lịch trình.",
    ],
    relatedSlugs: ["gian-bep-xanh", "ao-dai-doan-trang"],
    metaTitle: "Workshop Đánh thức sinh khí — Ngày 02/01/2027 | Vegan Food Fair 2027",
    metaDescription:
      "Thông tin Workshop Đánh thức sinh khí (dinh dưỡng & vận động) và Yoga cộng đồng ngày 02/01/2027 tại Bảo tàng Quảng Trị. Tham gia miễn phí.",
  },
  {
    slug: "ky-luc-ban-do-viet-nam-bang-banh-loc-chay",
    eyebrow: "Sắc màu văn hóa Việt • Lễ Khai Mạc • 18h45 | 31/12/2026",
    title: "Nghi thức Thắp sáng thịnh vượng",
    subtitle:
      "Hoạt động trình diễn mô hình bánh bột lọc — Điểm nhấn Lễ Khai Mạc VEGAN FOOD FAIR 2027",
    dateNote: "18h45, Thứ Năm, ngày 31/12/2026 (Trong Lễ Khai Mạc)",
    location:
      "Lễ khai mạc Hội chợ Ẩm thực Thuần chay — Bảo tàng Quảng Trị, 08 Hùng Vương, Đồng Hới",
    isFreeAdmission: true,
    isTentative: false,
    pendingNote:
      "Hình ảnh trên là ảnh phối cảnh mô hình bánh bột lọc do Ban Tổ chức cung cấp; số lượng bánh và kích thước thực tế sẽ được ghi nhận trực tiếp tại Lễ Khai Mạc lúc 18h45 ngày 31/12/2026.",
    imageSrc: "/images/nghi-thuc-thap-sang-thinh-vuong.webp",
    imageAlt:
      "Hình ảnh minh họa mô hình bánh bột lọc — Nghi thức Thắp sáng thịnh vượng lúc 18h45 ngày 31/12/2026",
    overview: [
      "Nghi thức Thắp sáng thịnh vượng là điểm nhấn trong lễ khai mạc VEGAN FOOD FAIR 2027, lấy cảm hứng từ bánh bột lọc – nét đẹp ẩm thực quê hương miền Trung, gửi gắm những mong ước về bình an, thịnh vượng và một năm mới tốt đẹp.",
      "Hoạt động diễn ra vào lúc 18h45 ngày 31/12/2026 ngay sau phần Trình diễn áo dài (18h35), bổ sung chiều sâu bản sắc quê hương Quảng Bình – Quảng Trị vào nhóm hoạt động Sắc màu văn hóa Việt.",
      "Khách tham quan và đại biểu được hòa mình vào không khí khai mạc ấm áp, sau đó cùng giao lưu, chụp ảnh lưu niệm (18h55) và trải nghiệm 30 gian hàng ẩm thực thuần chay (19h00).",
    ],
    confirmedPoints: [
      "Tên hoạt động chính thức: Nghi thức Thắp sáng thịnh vượng.",
      "Thời gian: 18h45, Thứ Năm, ngày 31/12/2026.",
      "Địa điểm: Lễ khai mạc Hội chợ Ẩm thực Thuần chay tại Bảo tàng Quảng Trị.",
      "Thuộc nhóm hoạt động: Sắc màu văn hóa Việt.",
    ],
    relatedSlugs: ["ao-dai-doan-trang", "gian-bep-xanh"],
    metaTitle: "Nghi thức Thắp sáng thịnh vượng | Vegan Food Fair 2027",
    metaDescription:
      "Nghi thức Thắp sáng thịnh vượng lúc 18h45 ngày 31/12/2026 — điểm nhấn mô hình bánh bột lọc trong Lễ Khai Mạc Vegan Food Fair 2027 tại Bảo tàng Quảng Trị.",
  },
];
