import type { MetadataRoute } from "next";
import { FEATURED_ACTIVITIES, NEWS_ARTICLES } from "@/data/event-content";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

  const staticRoutes = [
    "",
    "/activities",
    "/schedule",
    "/exhibitors",
    "/register/exhibitor",
    "/register/buffet",
    "/register/run",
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

  return [...staticRoutes, ...activityRoutes, ...newsRoutes];
}
