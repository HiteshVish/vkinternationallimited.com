import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { faqs, models } from "@/data/content";
import { serviceDetails } from "@/data/serviceDetails";
import Link from "next/link";
import { breadcrumbSchema, faqSchema, serviceSchema, webPageSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

const title = "IT Support, Maintenance & Office IT Services in Hong Kong";
const description = "Remote and onsite IT support, maintenance contracts, office relocation, and hardware setup from VK International Limited in Tsim Sha Tsui, Hong Kong.";

export const metadata: Metadata = pageMeta({ title, description, path: "/services" });

export default function ServicesPage() {
  return (
    <main className="mx-auto max-w-[1200px] px-5 py-14 lg:px-8">
      <JsonLd data={webPageSchema("/services", title, description)} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }])} />
      <JsonLd data={faqSchema(faqs)} />
      {serviceDetails.map((item) => <JsonLd key={item.slug} data={serviceSchema(item.title, item.description)} />)}
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Services", path: "/services" }]} />
      <p className="font-[family-name:var(--font-jetbrains)] text-[12px] uppercase tracking-[0.08em] text-muted">Services</p>
      <h1 className="mt-3 max-w-3xl font-[family-name:var(--font-fraunces)] text-[44px] leading-[1.05] lg:text-[64px]">IT support and office IT services in Hong Kong</h1>
      <p className="mt-5 max-w-3xl text-[18px] leading-7 text-muted">VK International Limited, in Tsim Sha Tsui, provides IT hardware, remote and onsite support, office relocation, and maintenance contracts for offices in Hong Kong.</p>
      <ul className="mt-12 divide-y divide-border border-y border-border">
        {serviceDetails.map((item) => (
          <li key={item.slug} className="grid gap-2 py-6 lg:grid-cols-12">
            <h2 className="font-[family-name:var(--font-fraunces)] text-[24px] lg:col-span-5"><Link className="link-underline" href={`/services/${item.slug}`}>{item.title}</Link></h2>
            <p className="text-[16px] leading-7 text-muted lg:col-span-7">{item.description}</p>
          </li>
        ))}
      </ul>
      <section className="mt-16 grid gap-8 border-t border-border pt-10 lg:grid-cols-3">
        {models.map((model) => (
          <article key={model.title}>
            <h2 className="font-[family-name:var(--font-fraunces)] text-[26px]">{model.title}</h2>
            <p className="mt-3 text-[16px] leading-7 text-muted">{model.body}</p>
          </article>
        ))}
      </section>
      <section className="mt-16">
        <h2 className="font-[family-name:var(--font-fraunces)] text-[32px]">Questions we get</h2>
        <FaqList items={faqs} />
      </section>
      <div className="mt-16"><CtaBand /></div>
    </main>
  );
}
