import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://noircafe.eg",
      lastModified: new Date("2026-12-01"),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
