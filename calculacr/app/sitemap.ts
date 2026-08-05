import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://calculacr.com";
  return [
    {
      url: base,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${base}/moroso`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${base}/aguinaldo`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${base}/finiquito`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ];
}
