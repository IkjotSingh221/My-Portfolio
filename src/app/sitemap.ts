import type { MetadataRoute } from "next";

// TODO: replace with final domain
const baseUrl = "https://ikjotsingh.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
