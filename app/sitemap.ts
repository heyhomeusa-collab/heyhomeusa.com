import type { MetadataRoute } from "next";
import { siteUrl } from "@/components/site-content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/privacy/", "/terms/"].map((path) => ({ url: `${siteUrl}${path}` }));
}
