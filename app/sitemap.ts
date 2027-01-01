import type { MetadataRoute } from "next";
import { CODABLE_GUIDES, CODABLE_GUIDES_BASE, CODABLE_GUIDES_INDEX_UPDATED } from "@/lib/codable-guides";

const baseUrl = "https://jeremycollins.net";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    ...["codable", "taktung", "tabforge", "paper-and-grain"].map((app) => ({
      url: `${baseUrl}/${app}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    {
      url: `${baseUrl}/flight-sim`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}${CODABLE_GUIDES_BASE}`,
      lastModified: new Date(CODABLE_GUIDES_INDEX_UPDATED),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...CODABLE_GUIDES.map((guide) => ({
      url: `${baseUrl}${CODABLE_GUIDES_BASE}/${guide.slug}`,
      lastModified: new Date(guide.updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    {
      url: `${baseUrl}/codable/privacy`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${baseUrl}/taktung/privacy`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${baseUrl}/tabforge/privacy`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${baseUrl}/paper-and-grain/privacy`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${baseUrl}/paper-and-grain/support`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/resume`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];
}
