import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { ServiceAreas } from "@/components/RelatedBlock";
import { posts } from "@/data/posts";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

const title = "IT Guides for Hong Kong Offices";
const description = "Plain guides from VK International Limited on office moves, maintenance contracts, support, and hardware in Hong Kong.";

export const metadata: Metadata = pageMeta({ title, description, path: "/blog" });

export default function BlogIndex() {
  return (
    <main className="mx-auto max-w-[1200px] px-5 py-14 lg:px-8">
      <JsonLd data={webPageSchema("/blog", title, description)} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Guides", path: "/blog" }])} />
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Guides", path: "/blog" }]} />
      <h1 className="mt-3 max-w-3xl font-[family-name:var(--font-fraunces)] text-[42px] leading-[1.05] lg:text-[56px]">Guides for Hong Kong offices</h1>
      <p className="mt-5 max-w-3xl text-[18px] leading-7 text-muted">VK International Limited writes these notes from the desk in Tsim Sha Tsui. They explain how we approach a job. They are not quotes.</p>
      <ul className="mt-12 divide-y divide-border border-y border-border">
        {posts.map((post) => (
          <li key={post.slug} className="py-6">
            <h2 className="font-[family-name:var(--font-fraunces)] text-[26px]">
              <Link className="link-underline" href={`/blog/${post.slug}`}>{post.title}</Link>
            </h2>
            <p className="mt-2 max-w-3xl text-[16px] leading-7 text-muted">{post.summary}</p>
          </li>
        ))}
      </ul>
      <ServiceAreas />
    </main>
  );
}
