import type { MetadataRoute } from "next";
const base = "https://storepulse1.netlify.app";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/demo", "/seo-checker", "/pricing", "/privacy", "/terms"].map((p) => ({ url: base + p, lastModified: new Date() }));
}
