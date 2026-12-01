import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { services } from "@/content/services";

const routes: { path: string; priority: number; changeFrequency: "monthly" | "yearly" }[] = [
  { path: "", priority: 1, changeFrequency: "monthly" },
  { path: "/services", priority: 0.9, changeFrequency: "monthly" },
  ...services.map((service) => ({
    path: `/services/${service.id}`,
    priority: 0.8,
    changeFrequency: "monthly" as const
  })),
  { path: "/book", priority: 0.9, changeFrequency: "yearly" },
  { path: "/corporate-eap", priority: 0.8, changeFrequency: "yearly" },
  { path: "/about", priority: 0.7, changeFrequency: "yearly" },
  { path: "/contact", priority: 0.7, changeFrequency: "yearly" },
  { path: "/faq", priority: 0.6, changeFrequency: "yearly" },
  { path: "/resources", priority: 0.5, changeFrequency: "monthly" },
  { path: "/accessibility", priority: 0.3, changeFrequency: "yearly" },
  { path: "/privacy", priority: 0.3, changeFrequency: "yearly" },
  { path: "/terms", priority: 0.3, changeFrequency: "yearly" }
];

export default function sitemap(): MetadataRoute.Sitemap {
  // No `lastModified`: it used to stamp every URL with the current time on each
  // request, which teaches crawlers to distrust the field. Add a real date for a
  // route when one exists.
  return routes.map((route) => ({
    url: `${site.url}${route.path}`,
    changeFrequency: route.changeFrequency,
    priority: route.priority
  }));
}
