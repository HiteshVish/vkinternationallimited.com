import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { RelatedBlock, ServiceAreas } from "@/components/RelatedBlock";
import { ScrollDepth } from "@/components/ScrollDepth";
import { getService, serviceDetails } from "@/data/serviceDetails";
import { posts } from "@/data/posts";
import { projects } from "@/data/content";
import { contact } from "@/data/site";
import { breadcrumbSchema, faqSchema, serviceSchema, webPageSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return serviceDetails.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return { title: "Service", robots: { index: false, follow: false } };
  return pageMeta({ title: service.title, description: service.description, path: `/services/${service.slug}` });
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: service.title, path: `/services/${service.slug}` },
  ];
  const relatedServices = service.related.map((item) => getService(item)).filter((item) => item != null);
  const relatedPosts = posts.filter((post) => post.serviceSlug === service.slug);
  return (
    <main className="mx-auto max-w-[1200px] px-5 py-14 lg:px-8">
      <ScrollDepth />
      <JsonLd data={webPageSchema(`/services/${service.slug}`, service.title, service.description)} />
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <JsonLd data={serviceSchema(service.title, service.description)} />
      <JsonLd data={faqSchema(service.faqs)} />
      <Breadcrumbs items={crumbs} />
      <h1 className="mt-3 max-w-3xl font-[family-name:var(--font-fraunces)] text-[42px] leading-[1.05] lg:text-[56px]">{service.title} in Hong Kong</h1>
      <p className="mt-5 max-w-3xl text-[18px] leading-7 text-muted">{service.intro}</p>
      <section className="mt-12 max-w-3xl border-t border-border pt-8">
        <h2 className="font-[family-name:var(--font-fraunces)] text-[28px]">Who is this for?</h2>
        <p className="mt-3 text-[16px] leading-7 text-muted">{service.audience}</p>
      </section>
      <section className="mt-10 max-w-3xl">
        <h2 className="font-[family-name:var(--font-fraunces)] text-[28px]">What is included?</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-[16px] leading-7 text-muted">
          {service.included.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </section>
      <section className="mt-10 max-w-3xl">
        <h2 className="font-[family-name:var(--font-fraunces)] text-[28px]">How does the work happen?</h2>
        <ol className="mt-4 space-y-4">
          {service.steps.map((step, index) => (
            <li key={step.title}>
              <h3 className="font-[family-name:var(--font-fraunces)] text-[20px]">{index + 1}. {step.title}</h3>
              <p className="mt-1 text-[16px] leading-7 text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="mt-12 max-w-3xl">
        <h2 className="mb-4 font-[family-name:var(--font-fraunces)] text-[28px]">Questions</h2>
        <FaqList items={service.faqs} />
      </section>
      <section className="mt-12 max-w-3xl border-t border-border pt-8">
        <h2 className="font-[family-name:var(--font-fraunces)] text-[28px]">Talk to the desk</h2>
        <p className="mt-3 text-[16px] leading-7">
          <a className="link-underline text-accent" href={contact.phoneHref}>{contact.phone}</a>
          {" · "}
          <a className="link-underline text-accent" href={contact.whatsapp}>WhatsApp</a>
          {" · "}
          <Link className="link-underline text-accent" href="/contact">Contact form</Link>
        </p>
      </section>
      <RelatedBlock title="Related services" links={relatedServices.map((item) => ({ href: `/services/${item.slug}`, label: item.title }))} />
      <RelatedBlock title="Related guides" links={relatedPosts.map((item) => ({ href: `/blog/${item.slug}`, label: item.title }))} />
      <RelatedBlock title="Projects" links={projects.slice(0, 3).map((item) => ({ href: `/projects/${item.slug}`, label: item.title }))} />
      <ServiceAreas />
    </main>
  );
}
