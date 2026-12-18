import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactForm } from "@/components/ContactForm";
import { JsonLd } from "@/components/JsonLd";
import { logos } from "@/data/site";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

const title = "IT Partners and MSP Professionals";
const description = "VK International Limited works with MSP Professionals in Kishtwar, India, on remote IT support for offices in Hong Kong. Phone +91 8716917956.";

export const metadata: Metadata = pageMeta({ title, description, path: "/partners" });

export default function PartnersPage() {
  return (
    <main className="mx-auto max-w-[1200px] px-5 py-14 lg:px-8">
      <JsonLd data={webPageSchema("/partners", title, description)} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Partners", path: "/partners" }])} />
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Partners", path: "/partners" }]} />
      <h1 className="max-w-3xl font-[family-name:var(--font-fraunces)] text-[44px] leading-[1.05] lg:text-[64px]">Who we work with.</h1>
      <p className="mt-5 max-w-xl text-[18px] leading-7 text-muted">MSP Professionals is our associate in India. They take remote infrastructure work. Hong Kong engineers still visit the office.</p>
      <ul className="mt-12 divide-y divide-border border-y border-border">
        {logos.map((item) => (
          <li key={item.name} className="grid gap-2 py-6 lg:grid-cols-2">
            <h2 className="font-[family-name:var(--font-fraunces)] text-[26px]">{item.name}</h2>
            <p className="text-[16px] leading-7 text-muted">{item.note}</p>
          </li>
        ))}
      </ul>
      <section className="mt-16 grid gap-10 border-t border-border pt-10 lg:grid-cols-2">
        <div>
          <h2 className="font-[family-name:var(--font-fraunces)] text-[32px]">If you want to refer work</h2>
          <p className="mt-3 text-[16px] leading-7 text-muted">Send the site, the scope, and when it has to be finished. We will say if we can take it.</p>
        </div>
        <ContactForm />
      </section>
    </main>
  );
}
