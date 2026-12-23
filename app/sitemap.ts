import type { MetadataRoute } from "next";
import { siteUrl } from "@/config/site";
import { portfolio } from "@/config/portfolio";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...portfolio.projects.map((project) => ({
      url: `${siteUrl}/projects/${project.id}/`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
