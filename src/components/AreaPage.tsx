import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { faqs } from "@/data/content";
import { contact } from "@/data/site";
import { breadcrumbSchema, faqSchema, webPageSchema } from "@/lib/schema";

export function AreaPage({
  path,
  crumb,
  eyebrow,
  title,
  lede,
  sections,
}: {
  path: string;
  crumb: string;
  eyebrow: string;
  title: string;
  lede: string;
  sections: { heading: string; body: string }[];
}) {
  return (
    <main className="mx-auto max-w-[1200px] px-5 py-14 lg:px-8">
      <JsonLd data={webPageSchema(path, title, lede)} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: crumb, path }])} />
      <JsonLd data={faqSchema(faqs.slice(0, 5))} />
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: crumb, path }]} />
      <p className="font-[family-name:var(--font-jetbrains)] text-[12px] uppercase tracking-[0.08em] text-muted">{eyebrow}</p>
      <h1 className="mt-3 max-w-3xl font-[family-name:var(--font-fraunces)] text-[42px] leading-[1.05] lg:text-[56px]">{title}</h1>
      <p className="mt-5 max-w-3xl text-[18px] leading-7 text-muted">{lede}</p>
      {sections.map((section) => (
        <section key={section.heading} className="mt-12 max-w-3xl border-t border-border pt-8">
          <h2 className="font-[family-name:var(--font-fraunces)] text-[28px]">{section.heading}</h2>
          <p className="mt-3 text-[16px] leading-7 text-muted">{section.body}</p>
        </section>
      ))}
      <p className="mt-10 text-[16px]">
        <Link className="link-underline text-accent" href="/services">See the services</Link>
        {" · "}
        <Link className="link-underline text-accent" href="/contact">Contact the desk</Link>
        {" · "}
        <a className="link-underline text-accent" href={contact.phoneHref}>{contact.phone}</a>
      </p>
      <section className="mt-14">
        <h2 className="mb-4 font-[family-name:var(--font-fraunces)] text-[28px]">Questions</h2>
        <FaqList items={faqs.slice(0, 5)} />
      </section>
    </main>
  );
}
