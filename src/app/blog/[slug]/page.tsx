import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { RelatedBlock, ServiceAreas } from "@/components/RelatedBlock";
import { getPost, posts } from "@/data/posts";
import { getService } from "@/data/serviceDetails";
import { articleSchema, breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Guide", robots: { index: false, follow: false } };
  return pageMeta({ title: post.title, description: post.description, path: `/blog/${post.slug}` });
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const service = getService(post.serviceSlug);
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Guides", path: "/blog" },
    { name: post.title, path: `/blog/${post.slug}` },
  ];
  const more = posts.filter((item) => item.slug !== post.slug).slice(0, 3);
  return (
    <main className="mx-auto max-w-[760px] px-5 py-14 lg:px-8">
      <JsonLd data={webPageSchema(`/blog/${post.slug}`, post.title, post.description)} />
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <JsonLd data={articleSchema({ title: post.title, description: post.description, path: `/blog/${post.slug}`, datePublished: post.datePublished, dateModified: post.dateModified })} />
      <Breadcrumbs items={crumbs} />
      <h1 className="mt-3 font-[family-name:var(--font-fraunces)] text-[40px] leading-[1.1] lg:text-[52px]">{post.title}</h1>
      <p className="mt-3 font-[family-name:var(--font-jetbrains)] text-[12px] text-muted">{post.datePublished} · VK International Limited</p>
      <p className="mt-5 text-[18px] leading-7 text-text">{post.summary}</p>
      {post.sections.map((section) => (
        <section key={section.heading} className="mt-10">
          <h2 className="font-[family-name:var(--font-fraunces)] text-[28px]">{section.heading}</h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 40)} className="mt-3 text-[16px] leading-7 text-muted">{paragraph}</p>
          ))}
        </section>
      ))}
      <section className="mt-10 border-t border-border pt-8">
        <h2 className="font-[family-name:var(--font-fraunces)] text-[28px]">What should you do next?</h2>
        <p className="mt-3 text-[16px] leading-7 text-muted">{post.conclusion}</p>
        {service ? <p className="mt-3"><Link className="link-underline text-accent" href={`/services/${service.slug}`}>{service.title}</Link></p> : null}
      </section>
      <RelatedBlock title="More guides" links={more.map((item) => ({ href: `/blog/${item.slug}`, label: item.title }))} />
      <ServiceAreas />
    </main>
  );
}
