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

export const metadata: Metadata = {
  title: {
    default: `${SITE_CONFIG.fullTitle} | ${SITE_CONFIG.theme}`,
    template: `%s | ${SITE_CONFIG.eventName}`,
  },
  description:
    "Hội chợ Ẩm thực Thuần chay GENKAN VEGAN — VEGAN FOOD FAIR 2027 (31/12/2026 – 02/01/2027 tại Quảng Trị). Khởi đầu xanh – Lan tỏa yêu thương.",
  icons: {
    icon: "/images/favicon.png",
    apple: "/images/favicon.png",
  },
  openGraph: {
    title: SITE_CONFIG.fullTitle,
    description: `${SITE_CONFIG.theme} • ${SITE_CONFIG.dateRangeLabel}`,
    type: "website",
    locale: "vi_VN",
    images: [
      {
        url: "/images/og-cover.jpg",
        width: 1200,
        height: 630,
        alt: SITE_CONFIG.fullTitle,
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
