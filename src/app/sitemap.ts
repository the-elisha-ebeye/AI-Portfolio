import type { MetadataRoute } from "next";
import { articles } from "@/content/insights";
import { projects } from "@/content/projects";
import { siteUrl } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = siteUrl();
  const pages: { path: string; priority: number }[] = [
    { path: "", priority: 1 },
    { path: "/services", priority: 0.9 },
    { path: "/projects", priority: 0.9 },
    { path: "/about", priority: 0.8 },
    { path: "/contact", priority: 0.8 },
    { path: "/insights", priority: 0.7 },
    ...projects.map((p) => ({ path: `/projects/${p.slug}`, priority: 0.8 })),
    ...articles.map((a) => ({ path: `/insights/${a.slug}`, priority: 0.6 })),
  ];
  return pages.map((p) => ({ url: `${url}${p.path}`, priority: p.priority }));
}
