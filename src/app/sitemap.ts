import type { MetadataRoute } from "next";
import { FEATURED_ACTIVITIES } from "@/data/event-content";
import { ACTIVITY_PROFILES } from "@/data/activity-profiles";
import { OFFICIAL_NEWS_ARTICLES } from "@/data/news";
import { INITIAL_BOOTHS } from "@/data/booth-map";
import { SITE_CONFIG } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL ?? SITE_CONFIG.productionUrl;

  const staticRoutes = [
    "",
    "/activities",
    "/schedule",
    "/lich-trinh",
    "/buffet-thuan-chay",
    "/dat-ve",
    "/so-do-hoi-cho",
    "/so-do-gian-hang",
    "/gian-hang",
    "/exhibitors",
    "/linh-vat-loc-loc",
    "/tin-tuc",
    "/news",
    "/gallery",
    "/contact",
    "/tickets/lookup",
    "/privacy",
    "/terms",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));

  const profileRoutes = ACTIVITY_PROFILES.map((p) => ({
    url: `${baseUrl}/hoat-dong/${p.slug}`,
    lastModified: new Date(),
  }));

  const activityRoutes = FEATURED_ACTIVITIES.map((a) => ({
    url: `${baseUrl}/activities/${a.slug}`,
    lastModified: new Date(),
  }));

  const newsRoutes = OFFICIAL_NEWS_ARTICLES.map((n) => ({
    url: `${baseUrl}/tin-tuc/${n.slug}`,
    lastModified: new Date(),
  }));

  const boothRoutes = INITIAL_BOOTHS.map((b) => ({
    url: `${baseUrl}/gian-hang/${b.boothCode}`,
    lastModified: new Date(),
  }));

  return [
    ...staticRoutes,
    ...profileRoutes,
    ...activityRoutes,
    ...newsRoutes,
    ...boothRoutes,
  ];
}
