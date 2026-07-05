import type { MetadataRoute } from "next";

// TODO: replace with final domain
const baseUrl = "https://ikjotsingh.vercel.app";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
