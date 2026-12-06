import type { MetadataRoute } from "next";
import { ALL_CONSEILS } from "@/lib/conseils-data";

const siteUrl = "https://technifaso.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticRoutes = [
    "",
    "/conseils",
    "/sous-traitance",
    "/membre-pro",
    "/contact",
    "/inscription",
    "/mentions-legales",
    "/politique-de-confidentialite",
  ].map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const conseilRoutes = ALL_CONSEILS.map((conseil) => ({
    url: `${siteUrl}/conseils/${conseil.slug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...conseilRoutes];
}
