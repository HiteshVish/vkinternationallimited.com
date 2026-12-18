import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { logos } from "@/data/site";

export const metadata: Metadata = {
  title: "Partners",
  description: "MSP Professionals in India handles remote support with the Hong Kong desk.",
  openGraph: { title: "Partners", description: "The India associate and how to work with us." },
};

export default function PartnersPage() {
  return (
    <main className="mx-auto max-w-[1200px] px-5 py-14 lg:px-8">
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
