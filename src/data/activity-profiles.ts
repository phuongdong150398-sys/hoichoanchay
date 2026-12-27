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
      "Trong khuôn khổ Ngày 01 – Gieo Mầm (31/12/2026), chương trình Sắc màu văn hóa Việt là điểm nhấn nghệ thuật chào đón năm mới 2027 tại Bảo tàng Quảng Trị.",
      "Hoạt động quy tụ phần biểu diễn văn nghệ dân tộc, chương trình trình diễn áo dài do nghệ nhân, nhà thiết kế Nguyễn Thị Đoan Trang thực hiện và nghi thức Thắp sáng hồn Việt.",
      "Không gian trình diễn kết nối vẻ đẹp thanh lịch của tà áo dài Việt Nam với thông điệp sống xanh 'Hòa bình bắt đầu từ những lựa chọn xanh'.",
    ],
    confirmedPoints: [
      "Thuộc nhóm Hoạt động 02 — Sắc màu văn hóa Việt.",
      "Nội dung gồm: Văn nghệ dân tộc, Trình diễn áo dài Đoan Trang, Thắp sáng hồn Việt.",
      "Giới thiệu nghệ nhân, nhà thiết kế Nguyễn Thị Đoan Trang.",
      "Tổ chức ngày 31/12/2026 theo lịch trình chính thức.",
    ],
    relatedSlugs: ["banh-mi-yeu-thuong", "gian-bep-xanh"],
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
    imageSrc: "/images/gallery-06-checkin.jpg",
    imageAlt:
      "Ảnh concept minh họa hoạt động thiện nguyện Bánh mì yêu thương tại Vegan Food Fair 2027",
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
    imageSrc: "/images/gallery-03-buffet.jpg",
    imageAlt:
      "Ảnh concept minh họa trải nghiệm chế biến món chay tại Workshop Gian bếp xanh",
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
    imageSrc: "/images/gallery-06-checkin.jpg",
    imageAlt:
      "Ảnh concept minh họa hoạt động cộng đồng Vẽ tranh Vì Hòa Bình tại Bảo tàng Quảng Trị",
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
    imageSrc: "/images/activity-03-yoga.jpg",
    imageAlt:
      "Ảnh concept minh họa Workshop Đánh thức sinh khí và Yoga cộng đồng ngày 02/01/2027",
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
    eyebrow: "Hoạt động 07 • Kỷ lục ẩm thực • Bánh lọc chay – Hương vị quê Việt",
    title: "Bản đồ Việt Nam bằng Bánh Lọc Chay",
    subtitle: "Kỷ lục ẩm thực tôn vinh văn hóa, ẩm thực quê hương và lối sống xanh",
    dateNote: "Trong khuôn khổ lễ hội (31/12/2026 – 02/01/2027 • Lịch giờ chi tiết cập nhật sau)",
    location: "Bảo tàng Quảng Trị – 08 Hùng Vương, Đồng Hới",
    isFreeAdmission: true,
    isTentative: true,
    pendingNote:
      "Khung giờ trình diễn cụ thể, số lượng bánh lọc và thông tin chi tiết về hồ sơ xác lập kỷ lục chính thức sẽ được Ban Tổ chức công bố bổ sung.",
    imageSrc: "/images/banh-loc-ban-do-viet-nam.webp",
    imageAlt:
      "Mô hình Bản đồ Việt Nam bằng Bánh Lọc Chay tại Hội chợ Ẩm thực Thuần chay 2027",
    overview: [
      "Hoạt động 'Kỷ lục ẩm thực — Bản đồ Việt Nam bằng Bánh Lọc Chay' chính thức được Ban Tổ chức xác nhận triển khai trong khuôn khổ Hội chợ Ẩm thực Thuần chay — Vegan Food Fair 2027.",
      "Tác phẩm tái hiện hình ảnh bản đồ dải đất chữ S cùng biểu tượng cổng thành Bình Quan đặc trưng của quê hương Quảng Trị, kết tinh từ những chiếc bánh lọc chay mộc mạc gói trọn hương vị truyền thống.",
      "Qua hoạt động điểm nhấn này, Ban Tổ chức gửi gắm thông điệp 'Bánh Lọc Chay – Hương Vị Quê Việt: Kết nối văn hóa, ẩm thực và lối sống xanh' tới người dân địa phương và du khách tham quan dịp đầu năm mới 2027.",
    ],
    confirmedPoints: [
      "Được Ban Tổ chức xác nhận khôi phục thành Hoạt động 07 chính thức tại lễ hội.",
      "Chủ đề: Kỷ lục ẩm thực Bản đồ Việt Nam bằng Bánh Lọc Chay — Hương vị quê Việt.",
      "Mở cửa tham quan và chiêm ngưỡng miễn phí trong không gian Bảo tàng Quảng Trị.",
    ],
    relatedSlugs: ["ao-dai-doan-trang", "gian-bep-xanh"],
    metaTitle: "Kỷ lục ẩm thực Bản đồ Việt Nam bằng Bánh Lọc Chay | Vegan Food Fair 2027",
    metaDescription:
      "Hoạt động kỷ lục ẩm thực Bản đồ Việt Nam bằng Bánh Lọc Chay được Ban Tổ chức xác nhận khôi phục tại Hội chợ Ẩm thực Thuần chay 2027 ở Đồng Hới.",
  },
];
