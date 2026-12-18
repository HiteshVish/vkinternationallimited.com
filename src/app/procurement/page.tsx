import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactForm } from "@/components/ContactForm";
import { JsonLd } from "@/components/JsonLd";
import { catalog, procSteps } from "@/data/content";
import { breadcrumbSchema, serviceSchema, webPageSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

const title = "IT Hardware Procurement in Hong Kong";
const description = "VK International Limited sources, checks, and delivers laptops, servers, and network gear for offices in Tsim Sha Tsui and across Hong Kong.";

export const metadata: Metadata = pageMeta({ title, description, path: "/procurement" });

export default function ProcurementPage() {
  return (
    <main className="mx-auto max-w-[1200px] px-5 py-14 lg:px-8">
      <JsonLd data={webPageSchema("/procurement", title, description)} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Procurement", path: "/procurement" }])} />
      <JsonLd data={serviceSchema(title, description)} />
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Procurement", path: "/procurement" }]} />
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="font-[family-name:var(--font-jetbrains)] text-[12px] uppercase tracking-[0.08em] text-muted">Procurement</p>
          <h1 className="mt-3 font-[family-name:var(--font-fraunces)] text-[44px] leading-[1.05] lg:text-[64px]">Order the machines. We check them first.</h1>
        </div>
        <p className="text-[18px] leading-7 text-muted lg:col-span-5 lg:pt-12">Tell us the seat count, the brands you already use, and the day the desks have to work. We quote before anything is bought.</p>
      </div>
      <ul className="mt-12 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
        {catalog.map((item) => (
          <li key={item.title} className="bg-background p-6">
            <h2 className="font-[family-name:var(--font-fraunces)] text-[22px]">{item.title}</h2>
            <p className="mt-2 text-[15px] leading-6 text-muted">{item.body}</p>
          </li>
        ))}
      </ul>
      <ol className="mt-16 grid gap-8 border-t border-border pt-10 lg:grid-cols-4">
        {procSteps.map((step) => (
          <li key={step.n}>
            <span className="font-[family-name:var(--font-jetbrains)] text-[12px] text-muted">{step.n}</span>
            <h2 className="mt-2 font-[family-name:var(--font-fraunces)] text-[22px]">{step.title}</h2>
            <p className="mt-2 text-[15px] leading-6 text-muted">{step.body}</p>
          </li>
        ))}
      </ol>
      <section className="mt-16 grid gap-10 border-t border-border pt-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="font-[family-name:var(--font-fraunces)] text-[32px]">Send the list.</h2>
          <p className="mt-3 text-[16px] leading-7 text-muted">Include quantities if you have them. If not, describe the office and we will ask the rest.</p>
        </div>
        <div className="lg:col-span-6 lg:col-start-7"><ContactForm /></div>
      </section>
    </main>
  );
}
