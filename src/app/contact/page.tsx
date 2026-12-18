import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactForm } from "@/components/ContactForm";
import { JsonLd } from "@/components/JsonLd";
import { contact } from "@/data/site";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

const title = "Contact VK International in Tsim Sha Tsui";
const description = "Call or WhatsApp +852 5428 3764, or email support@vkinternationallimited.com. VK International Limited, Unit 308, Chevalier House, Tsim Sha Tsui, Kowloon.";

export const metadata: Metadata = pageMeta({ title, description, path: "/contact" });

export default function ContactPage() {
  return (
    <main className="mx-auto grid max-w-[1200px] gap-12 px-5 py-14 lg:grid-cols-12 lg:px-8">
      <JsonLd data={webPageSchema("/contact", title, description)} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])} />
      <div className="lg:col-span-12"><Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }]} /></div>
      <section className="lg:col-span-5">
        <h1 className="font-[family-name:var(--font-fraunces)] text-[44px] leading-[1.05] lg:text-[60px]">Call or write.</h1>
        <p className="mt-5 text-[18px] leading-7 text-muted">Say whether you need hardware, a support contract, or a move date. We reply from the Hong Kong desk.</p>
        <dl className="mt-8 space-y-4 text-[16px]">
          <div>
            <dt className="font-[family-name:var(--font-jetbrains)] text-[12px] uppercase tracking-[0.08em] text-muted">Phone</dt>
            <dd className="mt-1"><a className="link-underline text-accent" href={contact.phoneHref}>{contact.phone}</a></dd>
          </div>
          <div>
            <dt className="font-[family-name:var(--font-jetbrains)] text-[12px] uppercase tracking-[0.08em] text-muted">Email</dt>
            <dd className="mt-1"><a className="link-underline text-accent" href={`mailto:${contact.email}`}>{contact.email}</a></dd>
          </div>
          <div>
            <dt className="font-[family-name:var(--font-jetbrains)] text-[12px] uppercase tracking-[0.08em] text-muted">Office</dt>
            <dd className="mt-1 max-w-sm leading-7"><a className="link-underline" href={contact.maps}>{contact.address}</a></dd>
          </div>
        </dl>
      </section>
      <section className="border-t border-border pt-8 lg:col-span-6 lg:col-start-7 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
        <h2 className="mb-6 font-[family-name:var(--font-fraunces)] text-[28px]">The form</h2>
        <ContactForm />
      </section>
      <section className="lg:col-span-12">
        <h2 className="mb-4 font-[family-name:var(--font-fraunces)] text-[28px]">Map</h2>
        <iframe title="Map of Chevalier House, Tsim Sha Tsui" src="https://maps.google.com/maps?q=Unit%20308%203%2FF%20Chevalier%20House%2045-51%20Chatham%20Road%20South%20Tsim%20Sha%20Tsui&z=16&output=embed" className="h-80 w-full border border-border" loading="lazy" />
      </section>
    </main>
  );
}
