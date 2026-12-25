import { SITE_CONFIG } from "@/config/site";
import { OFFICIAL_BUFFET_INFO } from "@/data/official-buffet";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://hoichoamthuc.vercel.app";

export function buildFestivalEventJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Festival",
    name: SITE_CONFIG.fullTitle,
    description: `${SITE_CONFIG.theme} • ${SITE_CONFIG.slogan}. Hội chợ vào cửa tự do với 30 gian hàng ẩm thực thuần chay, OCOP, đặc sản địa phương, văn hóa nghệ thuật, áo dài, thiện nguyện, Vẽ tranh Vì Hòa Bình, Yoga cộng đồng và Workshop dinh dưỡng.`,
    startDate: "2026-12-31T08:00:00+07:00",
    endDate: "2027-01-02T22:00:00+07:00",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    isAccessibleForFree: true,
    location: {
      "@type": "Place",
      name: SITE_CONFIG.venue.name,
      address: {
        "@type": "PostalAddress",
        streetAddress: "08 Hùng Vương",
        addressLocality: "Đồng Hới",
        addressRegion: "Quảng Trị",
        addressCountry: "VN",
      },
    },
    organizer: {
      "@type": "Organization",
      name: SITE_CONFIG.organizer,
      url: SITE_URL,
    },
    image: [`${SITE_URL}/images/hero-banner.jpg`],
    offers: {
      "@type": "Offer",
      name: "Vé tham quan khu vực Hội chợ (Vào cửa tự do)",
      price: 0,
      priceCurrency: "VND",
      availability: "https://schema.org/InStock",
      url: `${SITE_URL}/register/visitor`,
    },
  };
}

export function buildBuffetEventJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FoodEvent",
    name: OFFICIAL_BUFFET_INFO.title,
    description:
      "Đại tiệc Buffet Thuần chay 40 món thuộc khuôn khổ Vegan Food Fair 2027 tại Bảo tàng Quảng Trị – 08 Hùng Vương, Đồng Hới.",
    startDate: "2027-01-02T16:00:00+07:00",
    endDate: "2027-01-02T20:00:00+07:00",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    isAccessibleForFree: false,
    location: {
      "@type": "Place",
      name: SITE_CONFIG.venue.name,
      address: {
        "@type": "PostalAddress",
        streetAddress: "08 Hùng Vương",
        addressLocality: "Đồng Hới",
        addressRegion: "Quảng Trị",
        addressCountry: "VN",
      },
    },
    organizer: {
      "@type": "Organization",
      name: SITE_CONFIG.organizer,
      url: SITE_URL,
    },
    image: [
      `${SITE_URL}/images/official/official-buffet-ticket-pricing.webp`,
      `${SITE_URL}/images/official/official-buffet-menu.webp`,
    ],
    offers: [
      {
        "@type": "Offer",
        name: "Vé Người lớn — Đại tiệc Buffet Thuần chay 40 món",
        description: OFFICIAL_BUFFET_INFO.adultTicket.condition,
        price: OFFICIAL_BUFFET_INFO.adultTicket.priceVnd,
        priceCurrency: "VND",
        validFrom: "2026-12-25T00:00:00+07:00",
        url: `${SITE_URL}/dat-ve`,
      },
      {
        "@type": "Offer",
        name: "Vé Trẻ em — Đại tiệc Buffet Thuần chay 40 món",
        description: OFFICIAL_BUFFET_INFO.childTicket.condition,
        price: OFFICIAL_BUFFET_INFO.childTicket.priceVnd,
        priceCurrency: "VND",
        validFrom: "2026-12-25T00:00:00+07:00",
        url: `${SITE_URL}/dat-ve`,
      },
    ],
  };
}
