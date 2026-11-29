import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://mandimitra-opal.vercel.app";
  const lastModified = new Date("2026-11-26T00:00:00+05:30");

  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${baseUrl}/mobile`,
      lastModified,
      changeFrequency: "daily",
      priority: 0.9,
    },
  ];
}
