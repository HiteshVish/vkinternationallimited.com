import type { MetadataRoute } from "next";
import { projects } from "@/data/content";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const paths = [
    "",
    "/services",
    "/procurement",
    "/projects",
    "/partners",
    "/about-us",
    "/contact",
    "/hong-kong-it-support",
    "/tsim-sha-tsui-it-support",
    "/kowloon-it-support",
    "/india-it-support",
  ];
  return [
    ...paths.map((path) => ({
      url: `${SITE_URL}${path || "/"}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.7,
    })),
    ...projects.map((project) => ({
      url: `${SITE_URL}/projects/${project.slug}`,
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),
  ];
}
