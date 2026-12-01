import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.legalName,
    short_name: site.name,
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#2b4a66",
    icons: [
    { src: "/icon.png", sizes: "512x512", type: "image/png" },
    { src: "/icon-192.png", sizes: "192x192", type: "image/png" }
  ]
  };
}
