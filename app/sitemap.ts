import type { MetadataRoute } from "next";
import { SITE, canonical } from "@/lib/site";

const ROUTES: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/menu", priority: 0.8 },
  { path: "/nicotine-vape", priority: 0.7 },
  { path: "/cigarettes", priority: 0.7 },
  { path: "/native-cigarettes-centre-st", priority: 0.9 },
  { path: "/accessories", priority: 0.6 },
  { path: "/visit", priority: 0.7 },
  { path: "/contact", priority: 0.6 },
  { path: "/hours", priority: 0.6 },
  { path: "/delivery", priority: 0.5 },
  { path: "/faq", priority: 0.6 },
  { path: "/guides", priority: 0.5 },
  { path: "/guides/vape-shopping-basics", priority: 0.5 },
  { path: "/resources", priority: 0.5 },
  { path: "/resources/first-visit", priority: 0.5 },
  { path: "/privacy", priority: 0.3 },
  { path: "/accessibility", priority: 0.3 }
];

export default function sitemap(): MetadataRoute.Sitemap {
  if (!SITE.indexable) return [];
  return ROUTES.map(({ path, priority }) => ({
    url: canonical(path),
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority
  }));
}
