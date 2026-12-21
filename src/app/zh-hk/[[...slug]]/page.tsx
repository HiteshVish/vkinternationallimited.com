import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { RelatedBlock, ServiceAreas } from "@/components/RelatedBlock";
import { contact } from "@/data/site";
import { getPost, posts } from "@/data/posts";
import { getService, serviceDetails } from "@/data/serviceDetails";
import { articleSchema, breadcrumbSchema, faqSchema, serviceSchema, webPageSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

const pages: Record<string, { title: string; description: string }> = {
  "": { title: "香港資訊科技支援及硬件", description: "VK International Limited 在屯門提供硬件採購、遙距及到場支援、辦公室搬遷及保養合約。電話 +852 5428 3764。" },
  services: { title: "香港資訊科技服務", description: "屯門 VK International Limited 的硬件、支援、搬遷、保養、辦公室用品及項目外判。" },
  blog: { title: "香港辦公室指南", description: "VK International Limited 撰寫的搬遷、保養合約、支援及硬件說明。這些不是報價。" },
  contact: { title: "聯絡屯門辦事處", description: "致電或 WhatsApp +852 5428 3764，或電郵 support@vkinternationallimited.com。Unit 212, 2/F, Kin Wing Commercial Building, 24-30 Kin Wing Street, Tuen Mun, Hong Kong。" },
  "about-us": { title: "關於 VK International", description: "VK International Limited 是屯門 Kin Wing Commercial Building 的資訊科技公司。印度伙伴是 MSP Professionals。" },
  privacy: { title: "私隱", description: "VK International Limited 如何處理你在表格留下的姓名、電郵及訊息。保留期限屬 [CONFIRM]。" },
  terms: { title: "條款", description: "本網站的頁面是說明。工作在你接受書面報價後開始。正式法律用字屬 [CONFIRM]。" },
};

export function generateStaticParams() {
  const fixed = ["", "services", "blog", "contact", "about-us", "privacy", "terms", "procurement", "projects", "partners", "hong-kong-it-support", "tsim-sha-tsui-it-support", "kowloon-it-support", "india-it-support"];
  return [
    ...fixed.map((path) => ({ slug: path ? path.split("/") : [] })),
    ...serviceDetails.map((item) => ({ slug: ["services", item.slug] })),
    ...posts.map((item) => ({ slug: ["blog", item.slug] })),
  ];
}

function keyOf(slug?: string[]) {
  return (slug ?? []).join("/");
}

export async function generateMetadata({ params }: { params: Promise<{ slug?: string[] }> }): Promise<Metadata> {
  const { slug } = await params;
  const key = keyOf(slug);
  const service = key.startsWith("services/") ? getService(key.slice(9)) : undefined;
  const post = key.startsWith("blog/") ? getPost(key.slice(5)) : undefined;
  const found = service
    ? { title: service.zhTitle, description: service.zhDescription }
    : post
      ? { title: post.zhTitle, description: post.zhDescription }
      : pages[key] ?? (key ? { title: "VK International", description: "屯門 VK International Limited 的中文頁面。" } : pages[""]);
  if (!service && !post && key && !pages[key] && !["procurement", "projects", "partners", "hong-kong-it-support", "tsim-sha-tsui-it-support", "kowloon-it-support", "india-it-support"].includes(key)) {
    return { title: "找不到頁面", robots: { index: false, follow: false } };
  }
  return pageMeta({ title: found.title, description: found.description, path: `/zh-hk${key ? `/${key}` : ""}`, locale: "zh-HK" });
}

export default async function ZhPage({ params }: { params: Promise<{ slug?: string[] }> }) {
  const { slug } = await params;
  const key = keyOf(slug);
  const path = `/zh-hk${key ? `/${key}` : ""}`;
  if (key.startsWith("services/") && !getService(key.slice(9))) notFound();
  if (key.startsWith("blog/") && !getPost(key.slice(5))) notFound();
  const known = key === "" || key in pages || key.startsWith("services/") || key.startsWith("blog/") || ["procurement", "projects", "partners", "hong-kong-it-support", "tsim-sha-tsui-it-support", "kowloon-it-support", "india-it-support"].includes(key);
  if (!known) notFound();
  const service = key.startsWith("services/") ? getService(key.slice(9)) : undefined;
  const post = key.startsWith("blog/") ? getPost(key.slice(5)) : undefined;
  const title = service?.zhTitle ?? post?.zhTitle ?? pages[key]?.title ?? "VK International";
  const description = service?.zhDescription ?? post?.zhDescription ?? pages[key]?.description ?? "屯門 VK International Limited。";
  return (
    <main className="mx-auto max-w-[1200px] px-5 py-14 lg:px-8">
      <JsonLd data={webPageSchema(path, title, description, "zh-HK")} />
      <JsonLd data={breadcrumbSchema([{ name: "主頁", path: "/zh-hk" }, { name: title, path }])} />
      {service ? <JsonLd data={serviceSchema(service.zhTitle, service.zhDescription)} /> : null}
      {service ? <JsonLd data={faqSchema(service.faqs.map((item) => ({ q: item.zhQ, a: item.zhA })))} /> : null}
      {post ? <JsonLd data={articleSchema({ title: post.zhTitle, description: post.zhDescription, path, datePublished: post.datePublished, dateModified: post.dateModified, locale: "zh-HK" })} /> : null}
      <Breadcrumbs items={[{ name: "主頁", path: "/zh-hk" }, ...(key ? [{ name: title, path }] : [])]} />
      <h1 className="mt-3 max-w-3xl font-[family-name:var(--font-fraunces)] text-[40px] leading-[1.1]">{title}</h1>
      <p className="mt-5 max-w-3xl text-[18px] leading-7 text-muted">{service?.zhIntro ?? post?.zhSummary ?? description}</p>
      {key === "" || key === "services" ? (
        <ul className="mt-10 divide-y divide-border border-y border-border">
          {serviceDetails.map((item) => (
            <li key={item.slug} className="py-4">
              <Link className="link-underline font-[family-name:var(--font-fraunces)] text-[22px]" href={`/zh-hk/services/${item.slug}`}>{item.zhTitle}</Link>
              <p className="mt-1 text-[16px] leading-7 text-muted">{item.zhDescription}</p>
            </li>
          ))}
        </ul>
      ) : null}
      {key === "blog" ? (
        <ul className="mt-10 space-y-6">
          {posts.map((item) => (
            <li key={item.slug}>
              <Link className="link-underline font-[family-name:var(--font-fraunces)] text-[22px]" href={`/zh-hk/blog/${item.slug}`}>{item.zhTitle}</Link>
              <p className="mt-1 text-[16px] leading-7 text-muted">{item.zhSummary}</p>
            </li>
          ))}
        </ul>
      ) : null}
      {service ? (
        <>
          <h2 className="mt-10 font-[family-name:var(--font-fraunces)] text-[28px]">適合誰</h2>
          <p className="mt-3 text-[16px] leading-7 text-muted">{service.zhAudience}</p>
          <h2 className="mt-8 font-[family-name:var(--font-fraunces)] text-[28px]">包括什麼</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-[16px] leading-7 text-muted">{service.zhIncluded.map((item) => <li key={item}>{item}</li>)}</ul>
          <h2 className="mt-8 font-[family-name:var(--font-fraunces)] text-[28px]">過程</h2>
          <ol className="mt-3 space-y-3">{service.steps.map((step, index) => <li key={step.zhTitle} className="text-[16px] leading-7 text-muted">{index + 1}. {step.zhTitle}。{step.zhBody}</li>)}</ol>
          <h2 className="mb-4 mt-8 font-[family-name:var(--font-fraunces)] text-[28px]">問題</h2>
          <FaqList items={service.faqs.map((item) => ({ q: item.zhQ, a: item.zhA }))} />
        </>
      ) : null}
      {post ? post.sections.map((section) => (
        <section key={section.zhHeading} className="mt-8">
          <h2 className="font-[family-name:var(--font-fraunces)] text-[28px]">{section.zhHeading}</h2>
          {section.zhParagraphs.map((paragraph) => <p key={paragraph.slice(0, 24)} className="mt-3 text-[16px] leading-7 text-muted">{paragraph}</p>)}
        </section>
      )) : null}
      {post ? <p className="mt-8 text-[16px] leading-7">{post.zhConclusion}</p> : null}
      <p className="mt-8 text-[16px]">
        <a className="link-underline text-accent" href={contact.phoneHref}>{contact.phone}</a>
        {" · "}
        <a className="link-underline text-accent" href={contact.whatsapp}>WhatsApp</a>
      </p>
      <RelatedBlock title="相關服務" links={serviceDetails.slice(0, 4).map((item) => ({ href: `/zh-hk/services/${item.slug}`, label: item.zhTitle }))} />
      <ServiceAreas zh />
    </main>
  );
}
