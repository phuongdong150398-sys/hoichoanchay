import { SITE_CONFIG } from "@/config/site";
import { OFFICIAL_BUFFET_INFO } from "@/data/official-buffet";
import type { EditorialNewsArticle } from "@/data/news";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || SITE_CONFIG.productionUrl;

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_CONFIG.organizer,
    url: SITE_URL,
    sameAs: [SITE_CONFIG.facebookPageUrl],
    contactPoint: SITE_CONFIG.contact.hotlines.map((tel) => ({
      "@type": "ContactPoint",
      telephone: `+84${tel.replace(/\s+/g, "").replace(/^0/, "")}`,
      contactType: "customer service",
      areaServed: "VN",
      availableLanguage: "Vietnamese",
    })),
  };
}

export function buildFestivalEventJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Festival",
    name: SITE_CONFIG.fullTitle,
    description: `${SITE_CONFIG.theme} • ${SITE_CONFIG.mainMessage} Quy mô 30 gian hàng, 06 nhóm hoạt động trọng điểm và Đại tiệc Buffet Thuần chay hơn 40 món. Hội chợ vào cửa tự do.`,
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
        streetAddress: "08 Hùng Vương, phường Đồng Hới",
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
      `${SITE_URL}/images/og-cover-2027-v2.jpg`,
      `${SITE_URL}/images/hero-banner.jpg`,
    ],
    offers: {
      "@type": "Offer",
      name: "Vé tham quan khu vực Hội chợ (Vào cửa tự do)",
      price: 0,
      priceCurrency: "VND",
      availability: "https://schema.org/InStock",
      url: `${SITE_URL}/so-do-hoi-cho`,
    },
  };
}

export function buildOpeningCeremonyJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: "LỄ KHAI MẠC HỘI CHỢ ẨM THỰC THUẦN CHAY — VEGAN FOOD FAIR 2027",
    description:
      "Lễ Khai Mạc ngày 31/12/2026 tại Bảo tàng Quảng Trị từ 17:30 với nghệ thuật chào mừng, trình diễn áo dài (18:35) và Nghi thức Thắp sáng thịnh vượng — mô hình bánh bột lọc (18:45).",
    startDate: "2026-12-31T17:30:00+07:00",
    endDate: "2026-12-31T21:00:00+07:00",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    isAccessibleForFree: true,
    location: {
      "@type": "Place",
      name: SITE_CONFIG.venue.name,
      address: {
        "@type": "PostalAddress",
        streetAddress: "08 Hùng Vương, phường Đồng Hới",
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
    image: [`${SITE_URL}/images/og-cover-2027-v2.jpg`],
    subEvent: {
      "@type": "Event",
      name: "Nghi thức Thắp sáng thịnh vượng",
      description:
        "Nghi thức Thắp sáng thịnh vượng là điểm nhấn trong lễ khai mạc VEGAN FOOD FAIR 2027, lấy cảm hứng từ bánh bột lọc miền Trung.",
      startDate: "2026-12-31T18:45:00+07:00",
      url: `${SITE_URL}/hoat-dong/ky-luc-ban-do-viet-nam-bang-banh-loc-chay`,
    },
  };
}

export function buildBuffetEventJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FoodEvent",
    name: OFFICIAL_BUFFET_INFO.title,
    description:
      "Đại tiệc Buffet Thuần chay hơn 40 món thuộc khuôn khổ Vegan Food Fair 2027 tại Bảo tàng Quảng Trị – 08 Hùng Vương, phường Đồng Hới, tỉnh Quảng Trị.",
    startDate: "2027-01-02T17:00:00+07:00",
    endDate: "2027-01-02T20:00:00+07:00",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    isAccessibleForFree: false,
    location: {
      "@type": "Place",
      name: SITE_CONFIG.venue.name,
      address: {
        "@type": "PostalAddress",
        streetAddress: "08 Hùng Vương, phường Đồng Hới",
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
      `${SITE_URL}/images/official/official-buffet-ticket-pricing-v2.webp`,
      `${SITE_URL}/images/official/official-buffet-menu-v2.webp`,
    ],
    offers: [
      {
        "@type": "Offer",
        name: "Vé Người lớn — Đại tiệc Buffet Thuần chay hơn 40 món",
        description: OFFICIAL_BUFFET_INFO.adultTicket.condition,
        price: OFFICIAL_BUFFET_INFO.adultTicket.priceVnd,
        priceCurrency: "VND",
        validFrom: "2026-12-25T00:00:00+07:00",
        url: `${SITE_URL}/dat-ve`,
      },
      {
        "@type": "Offer",
        name: "Vé Trẻ em — Đại tiệc Buffet Thuần chay hơn 40 món",
        description: OFFICIAL_BUFFET_INFO.childTicket.condition,
        price: OFFICIAL_BUFFET_INFO.childTicket.priceVnd,
        priceCurrency: "VND",
        validFrom: "2026-12-25T00:00:00+07:00",
        url: `${SITE_URL}/dat-ve`,
      },
    ],
  };
}

export function buildArticleJsonLd(article: EditorialNewsArticle) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    image: [`${SITE_URL}${article.imageSrc}`],
    datePublished: "2026-12-27T09:00:00+07:00",
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.organizer,
      url: SITE_URL,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/tin-tuc/${article.slug}`,
    },
  };
}
