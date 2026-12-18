import type { Metadata } from "next";
import { Accordion } from "@/components/Accordion";
import { CtaBand } from "@/components/CtaBand";
import { faqs, models, services } from "@/data/content";

export const metadata: Metadata = {
  title: "Services",
  description: "Support, hardware, maintenance contracts, and office setup from Tsim Sha Tsui.",
  openGraph: { title: "Services", description: "Support, hardware, and office setup." },
};

export default function ServicesPage() {
  return (
    <main className="mx-auto max-w-[1200px] px-5 py-14 lg:px-8">
      <p className="font-[family-name:var(--font-jetbrains)] text-[12px] uppercase tracking-[0.08em] text-muted">Services</p>
      <h1 className="mt-3 max-w-3xl font-[family-name:var(--font-fraunces)] text-[44px] leading-[1.05] lg:text-[64px]">What we actually do.</h1>
      <p className="mt-5 max-w-xl text-[18px] leading-7 text-muted">Hardware, helpdesk, and the person who comes to the office when remote support is not enough.</p>
      <ul className="mt-12 divide-y divide-border border-y border-border">
        {services.map((item) => (
          <li key={item.title} className="grid gap-2 py-6 lg:grid-cols-12">
            <h2 className="font-[family-name:var(--font-fraunces)] text-[24px] lg:col-span-5">{item.title}</h2>
            <p className="text-[16px] leading-7 text-muted lg:col-span-7">{item.body}</p>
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
        <Accordion items={faqs} />
      </section>
      <div className="mt-16"><CtaBand /></div>
    </main>
  );
}
