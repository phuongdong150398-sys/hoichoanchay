import type { Metadata } from "next";
import { Cormorant_Garamond, Be_Vietnam_Pro } from "next/font/google";
import { SITE_CONFIG } from "@/config/site";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "vietnamese"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const beVietnam = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-be-vietnam",
  display: "swap",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || SITE_CONFIG.productionUrl;

const OG_IMAGE_URL = "https://hoichoamthuc.vercel.app/images/og-cover-2027-v2.jpg";
const OG_IMAGE_ALT = `${SITE_CONFIG.fullTitle} — ${SITE_CONFIG.theme}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Hội chợ Ẩm thực Thuần chay 2027 | Vegan Food Fair Quảng Trị",
    template: `%s | ${SITE_CONFIG.eventName}`,
  },
  description:
    "Khám phá Hội chợ Ẩm thực Thuần chay 2027 tại Bảo tàng Quảng Trị, Đồng Hới từ 31/12/2026 đến 02/01/2027. 30 gian hàng xanh, hơn 40 món Buffet và nhiều hoạt động văn hóa, cộng đồng. Vào cửa tự do.",
  keywords: [
    "Hội chợ ẩm thực thuần chay 2027",
    "Vegan Food Fair 2027",
    "Hội chợ ẩm thực Quảng Trị",
    "Hội chợ ẩm thực Đồng Hới",
    "Lễ hội ẩm thực chay Đồng Hới",
    "Buffet chay Đồng Hới",
    "Đại tiệc Buffet Thuần chay",
    "Sự kiện Tết Dương lịch 2027 tại Đồng Hới",
    "Địa điểm vui chơi Tết Dương lịch Quảng Trị",
    "Genkan Vegan",
    "Workshop Đánh thức sinh khí",
    "Áo dài Đoan Trang",
  ],
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/images/favicon.png",
    apple: "/images/favicon.png",
  },
  openGraph: {
    title: "Hội chợ Ẩm thực Thuần chay 2027 | Vegan Food Fair Quảng Trị",
    description:
      "Khám phá Hội chợ Ẩm thực Thuần chay 2027 tại Bảo tàng Quảng Trị, Đồng Hới từ 31/12/2026 đến 02/01/2027. 30 gian hàng xanh, hơn 40 món Buffet và nhiều hoạt động văn hóa, cộng đồng. Vào cửa tự do.",
    type: "website",
    locale: "vi_VN",
    url: SITE_URL,
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1200,
        height: 630,
        alt: OG_IMAGE_ALT,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hội chợ Ẩm thực Thuần chay 2027 | Vegan Food Fair Quảng Trị",
    description:
      "Khám phá Hội chợ Ẩm thực Thuần chay 2027 tại Bảo tàng Quảng Trị, Đồng Hới từ 31/12/2026 đến 02/01/2027. 30 gian hàng xanh, hơn 40 món Buffet và nhiều hoạt động văn hóa, cộng đồng. Vào cửa tự do.",
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1200,
        height: 630,
        alt: OG_IMAGE_ALT,
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`${cormorant.variable} ${beVietnam.variable}`}>
      <body className="min-h-screen bg-ivory text-ink antialiased selection:bg-forest selection:text-white">
        {children}
      </body>
    </html>
  );
}
