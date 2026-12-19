import type { MetadataRoute } from "next";
import { PROJECTS, SITE } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/work", "/services", "/about", "/contact"].map((path) => ({
    url: `${SITE.url}${path}`,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.8,
  }));
  const projects = PROJECTS.map((p) => ({
    url: `${SITE.url}/work/${p.slug}`,
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));
  return [
    ...pages,
    ...projects,
    { url: `${SITE.url}/chess`, changeFrequency: "yearly", priority: 0.5 },
  ];
}
