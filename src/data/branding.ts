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
    role: "Đơn vị tổ chức — Công ty TNHH TM&DV Genkan Vegan",
    expectedTargetPath: "/images/branding/logo-genkan-vegan.png",
    currentActiveSrc: "/images/branding/logo-genkan-vegan.png",
    hasDedicatedHighResFile: true,
    note: "Logo chính thức của Công ty TNHH TM&DV Genkan Vegan — đơn vị tổ chức Hội chợ Ẩm thực Thuần chay 2027.",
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
