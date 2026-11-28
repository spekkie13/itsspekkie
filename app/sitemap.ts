import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/config";

const routes = ["", "/about", "/schedule", "/events", "/code", "/music", "/links"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({ url: `${siteConfig.url}${r}` }));
}
