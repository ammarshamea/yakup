import type { MetadataRoute } from "next";
import { site } from "@/content/ar";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${site.url}/`,
      lastModified: new Date("2026-12-01"),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${site.url}/solutions/`,
      lastModified: new Date("2026-12-01"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ];
}
