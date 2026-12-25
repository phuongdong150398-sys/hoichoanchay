import type { MetadataRoute } from "next";
import { FEATURED_ACTIVITIES, NEWS_ARTICLES } from "@/data/event-content";
import { INITIAL_BOOTHS } from "@/data/booth-map";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://hoichoamthuc.vercel.app";

  const staticRoutes = [
    "",
    "/activities",
    "/schedule",
    "/lich-trinh",
    "/buffet-thuan-chay",
    "/dat-ve",
    "/so-do-gian-hang",
    "/exhibitors",
    "/register/visitor",
    "/register/exhibitor",
    "/register/buffet",
    "/dang-ky/buffet-40-mon",
    "/tickets/lookup",
    "/news",
    "/gallery",
    "/contact",
    "/privacy",
    "/terms",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));

  const activityRoutes = FEATURED_ACTIVITIES.map((a) => ({
    url: `${baseUrl}/activities/${a.slug}`,
    lastModified: new Date(),
  }));

  const newsRoutes = NEWS_ARTICLES.map((n) => ({
    url: `${baseUrl}/news/${n.slug}`,
    lastModified: new Date(),
  }));

  const boothRoutes = INITIAL_BOOTHS.map((b) => ({
    url: `${baseUrl}/gian-hang/${b.boothCode}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...activityRoutes, ...newsRoutes, ...boothRoutes];
}
