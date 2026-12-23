import type { MetadataRoute } from "next";
import { isDemo, siteUrl } from "@/config/env";
import { site } from "@/config/site";
import { projects } from "@/content/work";

export default function sitemap(): MetadataRoute.Sitemap {
  if (isDemo) return [];
  const pages = [
    "",
    ...site.nav.map((l) => l.href),
    ...site.moreNav.map((l) => l.href),
    ...projects.map((p) => `/work/${p.slug}`),
    "/visit",
    "/privacy",
  ];
  return pages.map((path) => ({ url: `${siteUrl}${path}` }));
}
