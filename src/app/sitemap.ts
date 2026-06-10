import type { MetadataRoute } from "next";

const BASE_URL = "https://savoria.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { url: "/",            priority: 1.0,  changeFrequency: "weekly"  as const },
    { url: "/about",       priority: 0.8,  changeFrequency: "monthly" as const },
    { url: "/menu",        priority: 0.9,  changeFrequency: "weekly"  as const },
    { url: "/gallery",     priority: 0.7,  changeFrequency: "monthly" as const },
    { url: "/reservation", priority: 0.9,  changeFrequency: "monthly" as const },
    { url: "/contact",     priority: 0.7,  changeFrequency: "monthly" as const },
  ];

  return routes.map(({ url, priority, changeFrequency }) => ({
    url: `${BASE_URL}${url}`,
    lastModified: new Date(),
    changeFrequency,
    priority,
  }));
}
