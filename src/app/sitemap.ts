import type { MetadataRoute } from "next";
import { projects } from "@/data/content";
import { posts } from "@/data/posts";
import { serviceDetails } from "@/data/serviceDetails";
import { SITE_URL } from "@/lib/seo";

const staticPaths = [
  "",
  "/services",
  "/procurement",
  "/projects",
  "/partners",
  "/about-us",
  "/contact",
  "/blog",
  "/privacy",
  "/terms",
  "/hong-kong-it-support",
  "/tsim-sha-tsui-it-support",
  "/kowloon-it-support",
  "/india-it-support",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const dated = "2026-12-18";
  const entries: MetadataRoute.Sitemap = staticPaths.flatMap((path) => {
    const en = `${SITE_URL}${path || "/"}`;
    const zh = path === "" ? `${SITE_URL}/zh-hk` : `${SITE_URL}/zh-hk${path}`;
    return [en, zh].map((url) => ({
      url,
      lastModified: dated,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.7,
    }));
  });
  for (const service of serviceDetails) {
    entries.push(
      { url: `${SITE_URL}/services/${service.slug}`, lastModified: service.updated, changeFrequency: "monthly", priority: 0.8 },
      { url: `${SITE_URL}/zh-hk/services/${service.slug}`, lastModified: service.updated, changeFrequency: "monthly", priority: 0.6 },
    );
  }
  for (const post of posts) {
    entries.push(
      { url: `${SITE_URL}/blog/${post.slug}`, lastModified: post.dateModified, changeFrequency: "yearly", priority: 0.6 },
      { url: `${SITE_URL}/zh-hk/blog/${post.slug}`, lastModified: post.dateModified, changeFrequency: "yearly", priority: 0.5 },
    );
  }
  for (const project of projects) {
    entries.push({ url: `${SITE_URL}/projects/${project.slug}`, lastModified: dated, changeFrequency: "yearly", priority: 0.5 });
  }
  return entries;
}
