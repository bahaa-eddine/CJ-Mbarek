import type { MetadataRoute } from "next";

const baseUrl = "https://commissaire-oued-zem.ma";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  // AR = default locale (no prefix), FR = /fr/...
  const arPages = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/من-نحن", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/الخدمات", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/اتصل-بنا", priority: 0.7, changeFrequency: "monthly" as const },
  ];

  const frPages = [
    { path: "/fr", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/fr/a-propos", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/fr/services", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/fr/contact", priority: 0.7, changeFrequency: "monthly" as const },
  ];

  return [...arPages, ...frPages].map(({ path, priority, changeFrequency }) => ({
    url: `${baseUrl}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
    alternates: {
      languages: {
        ar: `${baseUrl}/`,
        fr: `${baseUrl}/fr`,
      },
    },
  }));
}
