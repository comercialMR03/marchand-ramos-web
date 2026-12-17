import type { MetadataRoute } from "next";
import { projects, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/proyectos`, changeFrequency: "weekly", priority: 0.8 },
    ...projects.map((p) => ({
      url: `${site.url}/proyectos/${p.slug}`,
      changeFrequency: p.status === "ejecucion" ? ("weekly" as const) : ("yearly" as const),
      priority: 0.6,
    })),
  ];
}
