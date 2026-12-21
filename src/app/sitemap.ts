import type { MetadataRoute } from "next";
import { LEADERSHIP_2026 } from "@/lib/constants/leadership";

const SITE_URL =
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : null) ??
  process.env.NEXT_PUBLIC_APP_URL ??
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : null) ??
  "https://uniport-foundation.vercel.app";

const ROUTES: Array<{ path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }> = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/about", priority: 0.9, changeFrequency: "monthly" },
  { path: "/campaigns", priority: 0.9, changeFrequency: "weekly" },
  { path: "/donate", priority: 0.9, changeFrequency: "weekly" },
  { path: "/partnerships", priority: 0.7, changeFrequency: "monthly" },
  { path: "/alumni", priority: 0.7, changeFrequency: "monthly" },
  { path: "/stewardship", priority: 0.8, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.6, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const leadershipRoutes: MetadataRoute.Sitemap = LEADERSHIP_2026.map((m) => ({
    url: `${SITE_URL}/about/leadership/${m.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.5,
  }));
  return [
    ...ROUTES.map((r) => ({
      url: `${SITE_URL}${r.path}`,
      lastModified,
      changeFrequency: r.changeFrequency,
      priority: r.priority,
    })),
    ...leadershipRoutes,
  ];
}
