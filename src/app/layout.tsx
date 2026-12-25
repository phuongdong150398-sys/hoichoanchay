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
  process.env.NEXT_PUBLIC_SITE_URL || "https://hoichoamthuc.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_CONFIG.fullTitle} | ${SITE_CONFIG.theme}`,
    template: `%s | ${SITE_CONFIG.eventName}`,
  },
  description:
    "Hội chợ Ẩm thực Thuần chay GENKAN VEGAN — VEGAN FOOD FAIR 2027 từ 31/12/2026 – 02/01/2027 tại Bảo tàng Quảng Trị – 08 Hùng Vương, Đồng Hới. Vào cửa tự do, 30 gian hàng xanh và Đại tiệc Buffet Thuần chay 40 món.",
  keywords: [
    "Hội chợ ẩm thực thuần chay 2027",
    "Vegan Food Fair 2027",
    "Genkan Vegan",
    "Lễ hội ẩm thực chay Quảng Trị",
    "Hội chợ ẩm thực Đồng Hới",
    "Buffet chay Đồng Hới",
    "Đại tiệc Buffet Thuần chay",
    "Sự kiện Tết Dương lịch 2027 tại Đồng Hới",
    "Địa điểm vui chơi Tết Dương lịch tại Quảng Trị",
  ],
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/images/favicon.png",
    apple: "/images/favicon.png",
  },
  openGraph: {
    title: SITE_CONFIG.fullTitle,
    description: `${SITE_CONFIG.theme} • ${SITE_CONFIG.slogan} • ${SITE_CONFIG.dateRangeLabel} tại ${SITE_CONFIG.venue.shortAddress}`,
    type: "website",
    locale: "vi_VN",
    url: SITE_URL,
    images: [
      {
        url: "/images/og-cover.jpg",
        width: 1200,
        height: 630,
        alt: `${SITE_CONFIG.fullTitle} — ${SITE_CONFIG.theme}`,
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
