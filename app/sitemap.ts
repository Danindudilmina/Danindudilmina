import type { MetadataRoute } from "next";
import { pagedProjects } from "@/content/projects";
import { site } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${site.url}/`, lastModified: now, priority: 1 },
    { url: `${site.url}/work/`, lastModified: now, priority: 0.9 },
    { url: `${site.url}/about/`, lastModified: now, priority: 0.8 },
    ...pagedProjects.map((p) => ({
      url: `${site.url}/work/${p.slug}/`,
      lastModified: now,
      priority: p.featured ? 0.8 : 0.6,
    })),
  ];
}
