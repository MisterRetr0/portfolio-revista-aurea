import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const site = process.env.SITE_URL || "https://camilojimenez.dev";
  return [{ url: site, changeFrequency: "monthly", priority: 1 }];
}
