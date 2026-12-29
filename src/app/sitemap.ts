import type { MetadataRoute } from "next";
import { host } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: host }];
}
