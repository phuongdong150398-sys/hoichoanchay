export interface PressArticle {
  id: string;
  outlet: string;
  publishedAt: string;
  title: string;
  url: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
}

export const PRESS_ARTICLES: PressArticle[] = [
  {
    id: "bao-quang-tri-2026-12-18",
    outlet: "Báo Quảng Trị",
    publishedAt: "18/12/2026",
    title: "Ra mắt Hội chợ Ẩm thực thuần chay – Vegan Food Fair 2027",
    url: "https://baoquangtri.vn/xa-hoi/202612/ra-mat-hoi-cho-am-thuc-thuan-chay-vegan-food-fair-2027-9ea1973/",
    description:
      "Ngày 18/12/2026, chương trình ra mắt Hội chợ Ẩm thực Thuần chay – Vegan Food Fair 2027 được tổ chức tại Bảo tàng Quảng Trị, giới thiệu các hoạt động ẩm thực, văn hóa, thiện nguyện và kết nối cộng đồng trong dịp chào đón năm mới.",
    imageSrc: "/images/story-quang-tri.jpg",
    imageAlt:
      "Hình ảnh minh họa sự kiện Ra mắt Hội chợ Ẩm thực Thuần chay — Vegan Food Fair 2027 tại Bảo tàng Quảng Trị",
  },
];
