import type { NewsArticle } from "@/types/event";

export interface EditorialNewsArticle extends NewsArticle {
  imageSrc: string;
  imageAlt: string;
  sourceLabel: string;
  sourceUrl: string;
  metaTitle: string;
  metaDescription: string;
  relatedSlugs: string[];
  isPromoArticle?: boolean;
}

export const OFFICIAL_NEWS_ARTICLES: EditorialNewsArticle[] = [
  {
    slug: "chinh-thuc-ra-mat-hoi-cho-am-thuc-thuan-chay-2027",
    title: "Chính thức ra mắt Hội chợ Ẩm thực Thuần chay — Vegan Food Fair 2027",
    publishedAt: "27/12/2026",
    category: "Sự kiện chính thức",
    isProvisionalNotice: false,
    imageSrc: "/images/hero-banner.jpg",
    imageAlt:
      "Lễ ra mắt Hội chợ Ẩm thực Thuần chay — Vegan Food Fair 2027 tại Bảo tàng Quảng Trị",
    sourceLabel: "Báo Quảng Trị & Fanpage chính thức",
    sourceUrl:
      "https://baoquangtri.vn/xa-hoi/202612/ra-mat-hoi-cho-am-thuc-thuan-chay-vegan-food-fair-2027-9ea1973/",
    metaTitle:
      "Chính thức ra mắt Hội chợ Ẩm thực Thuần chay 2027 tại Quảng Trị",
    metaDescription:
      "Thông tin lễ ra mắt Hội chợ Ẩm thực Thuần chay — Vegan Food Fair 2027 với Đại diện tổ chức: Công ty TNHH TM&DV Genkan Vegan và đơn vị phối hợp Thiện Nguyện Vegan Group tại Đồng Hới.",
    relatedSlugs: [
      "kham-pha-sau-hoat-dong-noi-bat-tai-vegan-food-fair-2027",
      "cong-bo-so-do-mat-bang-hoi-cho",
    ],
    excerpt:
      "Sự kiện chào đón năm mới 2027 diễn ra từ 31/12/2026 đến 02/01/2027 tại Bảo tàng Quảng Trị – 08 Hùng Vương, Đồng Hới với 30 gian hàng xanh và nhiều hoạt động cộng đồng.",
    content: [
      "Hội chợ Ẩm thực Thuần chay — Vegan Food Fair 2027 có Đại diện tổ chức: Công ty TNHH TM&DV Genkan Vegan phối hợp cùng Thiện Nguyện Vegan Group, mang chủ đề 'Khởi đầu xanh – Lan tỏa yêu thương' và thông điệp 'Hòa bình bắt đầu từ những lựa chọn xanh'.",
      "Sự kiện diễn ra trong 03 ngày liên tiếp từ 31/12/2026 đến 02/01/2027 tại Bảo tàng Quảng Trị – 08 Hùng Vương, phường Đồng Hới, tỉnh Quảng Trị. Khu vực hội chợ mở cửa tự do cho toàn thể người dân và du khách tham quan dịp Tết Dương lịch 2027.",
      "Với quy mô 30 gian hàng ẩm thực thuần chay, sản phẩm xanh, sản phẩm OCOP và đặc sản vùng miền cùng chuỗi hoạt động văn hóa, nghệ thuật, thiện nguyện và Đại tiệc Buffet Thuần chay hơn 40 món, hội chợ hứa hẹn trở thành điểm hẹn văn hóa xanh ý nghĩa tại Đồng Hới.",
    ],
  },
  {
    slug: "kham-pha-sau-hoat-dong-noi-bat-tai-vegan-food-fair-2027",
    title: "Khám phá sáu nhóm hoạt động nổi bật tại Vegan Food Fair 2027",
    publishedAt: "28/12/2026",
    category: "Chương trình lễ hội",
    isProvisionalNotice: false,
    imageSrc: "/images/activity-be-mac-tong-ket.webp",
    imageAlt:
      "Toàn cảnh không gian Hội chợ Ẩm thực Thuần chay — Vegan Food Fair 2027 tại Đồng Hới",
    sourceLabel: "Fanpage Hội chợ Ẩm thực Thuần chay",
    sourceUrl: "https://www.facebook.com/photo/?fbid=1733779362095692",
    metaTitle:
      "Khám phá 06 hoạt động trọng điểm tại Vegan Food Fair 2027 Đồng Hới",
    metaDescription:
      "Tổng quan 06 nhóm hoạt động chính: 30 gian hàng xanh, Sắc màu văn hóa Việt (gồm Nghi thức Thắp sáng thịnh vượng lúc 18h45 ngày 31/12), Lan tỏa yêu thương, Kết nối cộng đồng, Workshop Đánh thức sinh khí và Đại tiệc Buffet hơn 40 món.",
    relatedSlugs: [
      "chinh-thuc-ra-mat-hoi-cho-am-thuc-thuan-chay-2027",
      "dai-tiec-buffet-thuan-chay-voi-hon-40-mon",
    ],
    excerpt:
      "Sáu nhóm hoạt động trọng điểm kết hợp hài hòa giữa ẩm thực thực vật, trình diễn áo dài, Nghi thức Thắp sáng thịnh vượng (18h45 ngày 31/12/2026), thiện nguyện và kết nối cộng đồng.",
    content: [
      "Chương trình Vegan Food Fair 2027 được cấu trúc thành 06 nhóm hoạt động trọng điểm xuyên suốt hành trình ba ngày Gieo Mầm – Lan Tỏa – Kết Nối.",
      "Các điểm nhấn gồm: không gian 30 gian hàng ẩm thực xanh & OCOP; chương trình Sắc màu văn hóa Việt trong Lễ Khai Mạc tối 31/12/2026 với nghệ thuật chào mừng, Trình diễn áo dài (18h35) và Nghi thức Thắp sáng thịnh vượng — trình diễn mô hình bánh bột lọc (18h45); hoạt động thiện nguyện Bánh mì yêu thương & Trao lộc đầu năm; không gian Kết nối cộng đồng qua Workshop Gian bếp xanh và Vẽ tranh vì hòa bình.",
      "Khép lại lễ hội vào ngày 02/01/2027 là Workshop Đánh thức sinh khí (tham gia miễn phí) và Đại tiệc Buffet Thuần chay hơn 40 món diễn ra từ 17h00 – 20h00 (áp dụng vé đăng ký riêng).",
    ],
  },
  {
    slug: "dai-tiec-buffet-thuan-chay-voi-hon-40-mon",
    title: "Đại tiệc Buffet Thuần chay với hơn 40 món đặc sắc tối 02/01/2027",
    publishedAt: "25/12/2026",
    category: "Đại tiệc Buffet",
    isProvisionalNotice: false,
    imageSrc: "/images/official/official-buffet-menu-v2.webp",
    imageAlt:
      "Poster thực đơn Đại tiệc Buffet Thuần chay hơn 40 món tại Bảo tàng Quảng Trị",
    sourceLabel: "Ấn phẩm thực đơn chính thức Genkan Vegan",
    sourceUrl: "https://www.facebook.com/Hoichoamthucthuanchay/",
    metaTitle:
      "Đại tiệc Buffet Thuần chay hơn 40 món — Thực đơn & Giá vé chính thức",
    metaDescription:
      "Thưởng thức hơn 40 món thuần chay từ Khai vị, Món chính, Món nước đến Tráng miệng từ 17h00 – 20h00 ngày 02/01/2027 tại Bảo tàng Quảng Trị. Vé người lớn 129.000đ, trẻ em 59.000đ.",
    relatedSlugs: [
      "uu-dai-mua-5-tang-1-den-30-12-2026",
      "kham-pha-sau-hoat-dong-noi-bat-tai-vegan-food-fair-2027",
    ],
    excerpt:
      "Thực đơn đa dạng gồm Khai vị, Món chính, Món nước, Nước uống và Bánh ngọt – Tráng miệng chính thức phục vụ từ 17h00 – 20h00 Thứ Bảy, 02/01/2027.",
    content: [
      "Khác với khu vực 30 gian hàng hội chợ mở cửa tự do, Đại tiệc Buffet Thuần chay là chương trình ẩm thực đặc biệt có vé riêng, diễn ra từ 17h00 – 20h00 ngày 02/01/2027 tại Bảo tàng Quảng Trị – 08 Hùng Vương, Đồng Hới.",
      "Giá vé chính thức được công bố ở hai mức: Vé Người lớn 129.000 VNĐ (áp dụng cho khách cao từ 1,3m trở lên) và Vé Trẻ em 59.000 VNĐ (áp dụng cho trẻ từ đủ 3 tuổi, cao dưới 1,3m). Mỗi vé dành cho 01 khách.",
      "Bảng thực đơn chính thức quy tụ đầy đủ các món khai vị đặc sản như Thanh Nem Quảng Trị, 24 món chính giàu sáng tạo như Lộc Lọc Vị Quảng, Bít Tết Hoàng Kim, Bánh Chưng Xứ Quảng, cùng món nước, nước uống giải nhiệt và tráng miệng thanh đạm.",
    ],
  },
  {
    slug: "uu-dai-mua-5-tang-1-den-30-12-2026",
    title: "Ưu đãi đặc biệt Buffet: Mua 5 tặng 1 áp dụng đến hết 30/12/2026",
    publishedAt: "26/12/2026",
    category: "Ưu đãi vé Buffet",
    isProvisionalNotice: true,
    isPromoArticle: true,
    imageSrc: "/images/official/promo-mua-5-tang-1-v2.webp",
    imageAlt:
      "Poster ưu đãi đặc biệt Mua 5 tặng 1 Đại tiệc Buffet Thuần chay hơn 40 món",
    sourceLabel: "Fanpage Hội chợ Ẩm thực Thuần chay",
    sourceUrl: "https://www.facebook.com/photo.php?fbid=1731347369005558",
    metaTitle:
      "Ưu đãi Buffet chay Đồng Hới: Mua 5 tặng 1 đến hết 30/12/2026",
    metaDescription:
      "Thông tin chương trình ưu đãi Mua 5 tặng 1 cho Đại tiệc Buffet Thuần chay hơn 40 món tại Vegan Food Fair 2027, áp dụng đến hết ngày 30/12/2026.",
    relatedSlugs: [
      "dai-tiec-buffet-thuan-chay-voi-hon-40-mon",
      "chinh-thuc-ra-mat-hoi-cho-am-thuc-thuan-chay-2027",
    ],
    excerpt:
      "Ban Tổ chức công bố chương trình ưu đãi Mua 5 tặng 1 dành cho khách đặt vé Đại tiệc Buffet trước ngày 31/12/2026. Liên hệ Hotline để xác nhận điều kiện áp dụng.",
    content: [
      "Nhằm khuyến khích các gia đình, nhóm bạn và tập thể cùng tham dự Đại tiệc Buffet Thuần chay vào tối 02/01/2027, Fanpage chính thức của hội chợ đã công bố chương trình Ưu đãi đặc biệt: Mua 5 tặng 1, áp dụng đến hết ngày 30/12/2026.",
      "Do điều kiện chi tiết về đối tượng vé tặng, khả năng cộng dồn giữa vé người lớn và vé trẻ em cũng như số lượt áp dụng đang chờ Ban Tổ chức ban hành hướng dẫn cụ thể, hệ thống đặt vé trực tuyến vẫn giữ nguyên công thức tính tiêu chuẩn theo từng loại vé.",
      "Quý khách có nhu cầu đăng ký theo nhóm để hưởng ưu đãi vui lòng liên hệ trực tiếp Hotline 0989 631 186 hoặc 0773 665 656 trước khi kết thúc thời hạn ngày 30/12/2026.",
    ],
  },
  {
    slug: "cong-bo-so-do-mat-bang-hoi-cho",
    title: "Công bố quy hoạch các phân khu chức năng trên Sơ đồ mặt bằng Hội chợ",
    publishedAt: "26/12/2026",
    category: "Thông tin mặt bằng",
    isProvisionalNotice: true,
    imageSrc: "/images/gallery-01-khong-gian.jpg",
    imageAlt: "Không gian mặt bằng Hội chợ Ẩm thực Thuần chay tại Bảo tàng Quảng Trị",
    sourceLabel: "Fanpage Hội chợ Ẩm thực Thuần chay",
    sourceUrl: "https://www.facebook.com/photo.php?fbid=1732251232248505",
    metaTitle: "Sơ đồ mặt bằng Hội chợ Ẩm thực Thuần chay Quảng Trị 2027",
    metaDescription:
      "Chi tiết các khu vực xác nhận trên sơ đồ: Cổng đường Quang Trung, quầy bán vé, gian hàng 3m × 3m, sân khấu 8m × 5m, khu sơ chế 10m × 10m và khu chế biến 25m × 7m.",
    relatedSlugs: [
      "cong-tac-chuan-bi-truoc-ngay-khai-mac",
      "chinh-thuc-ra-mat-hoi-cho-am-thuc-thuan-chay-2027",
    ],
    excerpt:
      "Sơ đồ tổ chức xác định rõ các khu vực gian hàng 3m × 3m, sân khấu trung tâm 8m × 5m, quầy vé cạnh cổng đường Quang Trung và hai khu chế biến riêng biệt.",
    content: [
      "Ban Tổ chức đã công bố các hạng mục bố trí mặt bằng chính tại khuôn viên Bảo tàng Quảng Trị (tiếp giáp đường Quang Trung và đường Hùng Vương), bảo đảm luồng di chuyển thông thoáng cho khách tham quan.",
      "Các phân khu được xác nhận bao gồm: Cổng hội chợ phía đường Quang Trung, Quầy bán vé đặt cạnh cổng, Sân khấu chính kích thước 8m × 5m, hệ thống gian hàng tiêu chuẩn 3m × 3m, Khu sơ chế 10m × 10m và Khu chế biến – tập kết vật tư 25m × 7m.",
      "Việc tách biệt khu sơ chế và khu chế biến vật tư khỏi không gian thưởng thức ẩm thực giúp duy trì cảnh quan sạch đẹp và an toàn vệ sinh thực phẩm trong suốt 03 ngày sự kiện.",
    ],
  },
  {
    slug: "workshop-danh-thuc-sinh-khi",
    title: "Workshop Đánh thức sinh khí: Dinh dưỡng và vận động ngày 02/01/2027",
    publishedAt: "27/12/2026",
    category: "Hoạt động cộng đồng",
    isProvisionalNotice: true,
    imageSrc: "/images/activity-danh-thuc-sinh-khi.webp",
    imageAlt: "Không gian minh họa Workshop Đánh thức sinh khí ngày 02/01/2027",
    sourceLabel: "Fanpage Hội chợ Ẩm thực Thuần chay",
    sourceUrl: "https://www.facebook.com/Hoichoamthucthuanchay/",
    metaTitle: "Workshop Đánh thức sinh khí — Dinh dưỡng và Vận động 02/01/2027",
    metaDescription:
      "Tìm hiểu thông tin Workshop Đánh thức sinh khí kết hợp Yoga cộng đồng vào ngày 02/01/2027 tại Bảo tàng Quảng Trị. Hoạt động tham gia miễn phí.",
    relatedSlugs: [
      "kham-pha-sau-hoat-dong-noi-bat-tai-vegan-food-fair-2027",
      "workshop-gian-bep-xanh-va-ve-tranh-vi-hoa-binh",
    ],
    excerpt:
      "Nằm trong chuỗi hoạt động Ngày 03 – Kết Nối (02/01/2027), Workshop Đánh thức sinh khí mở cửa tham gia miễn phí cùng chương trình Yoga cộng đồng.",
    content: [
      "Workshop Đánh thức sinh khí tập trung vào chủ đề dinh dưỡng và vận động, mang đến không gian chia sẻ gần gũi dành cho người dân địa phương và du khách yêu thích lối sống tỉnh thức trong ngày 02/01/2027.",
      "Chương trình gắn kết cùng hoạt động Yoga cộng đồng theo lịch trình Ngày 03 – Kết Nối tại Bảo tàng Quảng Trị và hoàn toàn miễn phí tham dự.",
      "Khung giờ tổ chức chi tiết và thông tin hướng dẫn tham gia sẽ được Ban Tổ chức cập nhật chính thức trên website khi hoàn tất công tác điều phối.",
    ],
  },
  {
    slug: "cong-tac-chuan-bi-truoc-ngay-khai-mac",
    title: "Công tác chuẩn bị trước ngày khai mạc Hội chợ Ẩm thực Thuần chay",
    publishedAt: "27/12/2026",
    category: "Công tác chuẩn bị",
    isProvisionalNotice: true,
    imageSrc: "/images/prepared-cong-tac-chuan-bi.webp",
    imageAlt: "Công tác chuẩn bị gian hàng và không gian cho ngày khai mạc 31/12/2026",
    sourceLabel: "Ban Tổ chức Genkan Vegan",
    sourceUrl: "https://www.facebook.com/Hoichoamthucthuanchay/",
    metaTitle: "Tiến độ chuẩn bị Vegan Food Fair 2027 trước ngày khai mạc 31/12",
    metaDescription:
      "Cập nhật tiến độ chốt danh sách gian hàng 27/12/2026 và công tác chuẩn bị mặt bằng tại Bảo tàng Quảng Trị cho Lễ khai mạc 31/12/2026.",
    relatedSlugs: [
      "cong-bo-so-do-mat-bang-hoi-cho",
      "chinh-thuc-ra-mat-hoi-cho-am-thuc-thuan-chay-2027",
    ],
    excerpt:
      "Tính đến ngày 27/12/2026 — mốc thời gian chốt danh sách gian hàng theo thông báo trên fanpage — Ban Tổ chức đang rà soát mặt bằng và hoàn thiện các khâu đón khách.",
    content: [
      "Chỉ còn vài ngày trước thời điểm khai mạc 31/12/2026, công tác phối hợp giữa Công ty TNHH TM&DV Genkan Vegan và Thiện Nguyện Vegan Group đang được triển khai khẩn trương tại Bảo tàng Quảng Trị.",
      "Ngày 27/12/2026 đánh dấu thời hạn chốt danh sách gian hàng tham gia theo thông báo từ fanpage chính thức. Danh sách thương hiệu đã xác nhận sẽ được cập nhật công khai trên trang Danh sách gian hàng ngay sau khi hoàn tất rà soát.",
      "Các bộ phận kỹ thuật, sân khấu, khu sơ chế và đón tiếp vé Buffet cũng đang hoàn thiện quy trình để sẵn sàng phục vụ khách tham quan vào cửa tự do suốt 03 ngày Tết Dương lịch 2027.",
    ],
  },
  {
    slug: "sac-mau-van-hoa-viet-ao-dai-doan-trang",
    title: "Sắc màu văn hóa Việt: Văn nghệ dân tộc và Áo dài Đoan Trang",
    publishedAt: "27/12/2026",
    category: "Văn hóa nghệ thuật",
    isProvisionalNotice: true,
    imageSrc: "/images/activity-van-nghe-khai-mac.webp",
    imageAlt: "Minh họa chương trình nghệ thuật chào mừng và Sắc màu văn hóa Việt",
    sourceLabel: "Fanpage Hội chợ Ẩm thực Thuần chay",
    sourceUrl: "https://www.facebook.com/Hoichoamthucthuanchay/",
    metaTitle: "Sắc màu văn hóa Việt — Trình diễn Áo dài Đoan Trang 31/12/2026",
    metaDescription:
      "Tìm hiểu hoạt động Sắc màu văn hóa Việt: Văn nghệ dân tộc, Trình diễn áo dài Đoan Trang và Thắp sáng hồn Việt ngày 31/12/2026 tại Đồng Hới.",
    relatedSlugs: [
      "kham-pha-sau-hoat-dong-noi-bat-tai-vegan-food-fair-2027",
      "chinh-thuc-ra-mat-hoi-cho-am-thuc-thuan-chay-2027",
    ],
    excerpt:
      "Hoạt động văn hóa nghệ thuật ngày 31/12/2026 tôn vinh nét đẹp truyền thống với văn nghệ dân tộc, Trình diễn áo dài Đoan Trang và Thắp sáng hồn Việt.",
    content: [
      "Bên cạnh không gian ẩm thực thuần chay, nhóm hoạt động Sắc màu văn hóa Việt góp phần tạo nên chiều sâu bản sắc dân tộc cho ngày khai mạc 31/12/2026.",
      "Chương trình dự kiến mang đến các tiết mục văn nghệ dân tộc, phần trình diễn áo dài của nghệ nhân, nhà thiết kế Nguyễn Thị Đoan Trang cùng nghi thức Thắp sáng hồn Việt.",
      "Thông tin chi tiết về bộ sưu tập áo dài và khung giờ biểu diễn chính thức sẽ tiếp tục được Ban Tổ chức cập nhật ngay khi được phê duyệt.",
    ],
  },
  {
    slug: "banh-mi-yeu-thuong-lan-toa-tinh-than-se-chia",
    title: "Bánh mì yêu thương — Hoạt động thiện nguyện lan tỏa tinh thần sẻ chia",
    publishedAt: "27/12/2026",
    category: "Thiện nguyện",
    isProvisionalNotice: true,
    imageSrc: "/images/activity-banh-mi-yeu-thuong.webp",
    imageAlt: "Hoạt động thiện nguyện Bánh mì yêu thương tại Vegan Food Fair 2027",
    sourceLabel: "Fanpage Hội chợ Ẩm thực Thuần chay",
    sourceUrl: "https://www.facebook.com/Hoichoamthucthuanchay/",
    metaTitle: "Bánh mì yêu thương — Hoạt động thiện nguyện Vegan Food Fair 2027",
    metaDescription:
      "Giới thiệu hoạt động Bánh mì yêu thương, Trao lộc đầu năm và hoạt động thiện nguyện phối hợp cùng Thiện Nguyện Vegan Group.",
    relatedSlugs: [
      "workshop-gian-bep-xanh-va-ve-tranh-vi-hoa-binh",
      "chinh-thuc-ra-mat-hoi-cho-am-thuc-thuan-chay-2027",
    ],
    excerpt:
      "Hoạt động Bánh mì yêu thương và Trao lộc đầu năm là nhịp cầu gắn kết lòng nhân ái dưới sự đồng hành của đơn vị phối hợp Thiện Nguyện Vegan Group.",
    content: [
      "Mang chủ đề 'Khởi đầu xanh – Lan tỏa yêu thương', hội chợ dành trọn một nhóm hoạt động cho tinh thần thiện nguyện cộng đồng với tên gọi Lan tỏa yêu thương.",
      "Thông qua chương trình Bánh mì yêu thương và Trao lộc đầu năm, Ban Tổ chức cùng Thiện Nguyện Vegan Group mong muốn gửi gắm những phần quà thuần chay ấm áp như một lời chúc an lành đầu năm mới.",
      "Lịch trình chi tiết và phương thức tổ chức cụ thể của hoạt động đang chờ Ban Tổ chức công bố chính thức.",
    ],
  },
  {
    slug: "workshop-gian-bep-xanh-va-ve-tranh-vi-hoa-binh",
    title: "Workshop Gian bếp xanh và Vẽ tranh Vì Hòa Bình kết nối cộng đồng",
    publishedAt: "27/12/2026",
    category: "Kết nối cộng đồng",
    isProvisionalNotice: true,
    imageSrc: "/images/activity-ve-tranh-hoa-binh.webp",
    imageAlt: "Hoạt động trải nghiệm và Vẽ tranh Vì Hòa Bình tại Vegan Food Fair 2027",
    sourceLabel: "Fanpage Hội chợ Ẩm thực Thuần chay",
    sourceUrl: "https://www.facebook.com/Hoichoamthucthuanchay/",
    metaTitle: "Workshop Gian bếp xanh & Vẽ tranh Vì Hòa Bình tại Đồng Hới",
    metaDescription:
      "Khám phá hoạt động trải nghiệm chế biến món chay tại Workshop Gian bếp xanh và không gian sáng tạo cộng đồng Vẽ tranh Vì Hòa Bình ngày 01/01/2027.",
    relatedSlugs: [
      "banh-mi-yeu-thuong-lan-toa-tinh-than-se-chia",
      "workshop-danh-thuc-sinh-khi",
    ],
    excerpt:
      "Hai hoạt động giàu tính tương tác giúp người tham quan trực tiếp trải nghiệm chế biến món chay và gửi gắm thông điệp hòa bình qua từng nét vẽ.",
    content: [
      "Nhóm hoạt động Kết nối cộng đồng tại Vegan Food Fair 2027 mang đến cơ hội tương tác gần gũi cho gia đình, các bạn trẻ và du khách khi ghé thăm Bảo tàng Quảng Trị.",
      "Tại Workshop Gian bếp xanh, khách tham quan được tìm hiểu nghệ thuật chế biến món ăn thuần thực vật và giao lưu văn hóa ẩm thực. Song song đó, hoạt động Vẽ tranh Vì Hòa Bình diễn ra vào ngày 01/01/2027 theo lịch trình ngày Lan Tỏa.",
      "Đây là những điểm nhấn góp phần truyền tải trọn vẹn thông điệp 'Hòa bình bắt đầu từ những lựa chọn xanh' trong những ngày đầu năm mới 2027.",
    ],
  },
];
