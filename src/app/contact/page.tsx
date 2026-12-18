import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { contact } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Call +852 5428 3764 or write from the contact form. Unit 308, Chevalier House, Tsim Sha Tsui.",
  openGraph: { title: "Contact", description: "Phone, address, and a short form." },
};

export default function ContactPage() {
  return (
    <main className="mx-auto grid max-w-[1200px] gap-12 px-5 py-14 lg:grid-cols-12 lg:px-8">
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
            <dd className="mt-1 max-w-sm leading-7">{contact.address}</dd>
          </div>
        </dl>
      </section>
      <section className="border-t border-border pt-8 lg:col-span-6 lg:col-start-7 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
        <h2 className="mb-6 font-[family-name:var(--font-fraunces)] text-[28px]">The form</h2>
        <ContactForm />
      </section>
    </main>
  );
}
