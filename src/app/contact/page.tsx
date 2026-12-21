import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactForm } from "@/components/ContactForm";
import { JsonLd } from "@/components/JsonLd";
import { contact } from "@/data/site";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

const title = "Contact VK International in Tuen Mun";
const description = "Call or WhatsApp +852 5428 3764, or email support@vkinternationallimited.com. VK International Limited, Unit 212, 2/F, Kin Wing Commercial Building, 24-30 Kin Wing Street, Tuen Mun, Hong Kong.";

export const metadata: Metadata = pageMeta({ title, description, path: "/contact" });

const contactChannels = [
  { label: "Call the team", value: contact.phone, href: contact.phoneHref, Icon: Phone },
  { label: "Email us", value: contact.email, href: `mailto:${contact.email}`, Icon: Mail },
  { label: "WhatsApp", value: "Message us directly", href: contact.whatsapp, Icon: MessageCircle, external: true },
];

export default function ContactPage() {
  return (
    <main className="overflow-hidden">
      <JsonLd data={webPageSchema("/contact", title, description)} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])} />

      <section className="relative isolate overflow-hidden border-b border-border bg-surface-1">
        <div aria-hidden="true" className="pointer-events-none absolute -left-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-accent/10 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-48 right-0 h-[28rem] w-[28rem] rounded-full bg-mark/10 blur-3xl" />
        <div className="relative mx-auto max-w-[1200px] px-5 pb-16 pt-8 lg:px-8 lg:pb-24 lg:pt-12">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }]} />

          <div className="mt-8 grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
            <div className="pt-2">
              <p className="font-[family-name:var(--font-jetbrains)] text-[11px] uppercase tracking-[0.17em] text-mark">
                Contact · Hong Kong desk
              </p>
              <h1 className="mt-5 max-w-xl font-[family-name:var(--font-fraunces)] text-[clamp(2.8rem,6vw,5rem)] leading-[0.98] tracking-[-0.035em] text-text">
                Let’s get your next IT job moving.
              </h1>
              <p className="mt-6 max-w-lg text-[16px] leading-7 text-muted md:text-[18px]">
                Tell us what your office needs—hardware, support, or a move date. Share the basics and our Hong Kong team will get back to you.
              </p>

              <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {contactChannels.map(({ label, value, href, Icon, external }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noreferrer" : undefined}
                      className="group flex items-center gap-4 rounded-[var(--radius-xl)] border border-border bg-background/80 p-4 shadow-[var(--card-shadow)] transition-all hover:-translate-y-0.5 hover:border-separator-strong hover:bg-surface-1"
                    >
                      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-lg)] border border-separator/40 bg-surface-2 text-accent transition-colors group-hover:text-mark">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-[family-name:var(--font-jetbrains)] text-[10px] uppercase tracking-[0.12em] text-muted">{label}</span>
                        <span className="mt-1 block break-words text-sm font-medium text-text sm:text-[15px]">{value}</span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-muted transition-colors group-hover:text-accent" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>

              <p className="mt-6 flex items-start gap-2 text-sm leading-6 text-muted">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-mark" aria-hidden="true" />
                Based in Tuen Mun, serving businesses across Hong Kong.
              </p>
            </div>

            <section className="rounded-[var(--radius-xl)] border border-border bg-background p-5 shadow-[var(--card-shadow)] sm:p-8 lg:p-9" aria-labelledby="contact-form-heading">
              <div className="mb-7 flex items-start justify-between gap-4 border-b border-border pb-5">
                <div>
                  <p className="font-[family-name:var(--font-jetbrains)] text-[10px] uppercase tracking-[0.14em] text-mark">Send an enquiry</p>
                  <h2 id="contact-form-heading" className="mt-2 font-[family-name:var(--font-fraunces)] text-3xl leading-tight text-text sm:text-4xl">
                    What can we help with?
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-muted">A few details are enough to get the conversation started.</p>
                </div>
                <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent-container text-accent sm:inline-flex">
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>
              <ContactForm />
            </section>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-5 py-16 lg:px-8 lg:py-24">
        <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:items-stretch lg:gap-12">
          <div className="flex flex-col justify-center">
            <p className="font-[family-name:var(--font-jetbrains)] text-[11px] uppercase tracking-[0.16em] text-mark">Visit our office</p>
            <h2 className="mt-3 font-[family-name:var(--font-fraunces)] text-4xl leading-tight text-text sm:text-5xl">
              Find us in Tuen Mun.
            </h2>
            <p className="mt-4 flex items-start gap-3 text-[15px] leading-7 text-muted">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
              <span>{contact.address}</span>
            </p>
            <a href={contact.maps} target="_blank" rel="noreferrer" className="mt-6 inline-flex w-fit items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-mark">
              Open in Google Maps <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
          <div className="overflow-hidden rounded-[var(--radius-xl)] border border-border bg-surface-2 p-2 shadow-[var(--card-shadow)]">
            <iframe
              title="Map of Kin Wing Commercial Building, Tuen Mun"
              src="https://maps.google.com/maps?q=Unit%20212%202%2FF%20Kin%20Wing%20Commercial%20Building%2024-30%20Kin%20Wing%20Street%20Tuen%20Mun%20Hong%20Kong&z=16&output=embed"
              className="h-[320px] w-full rounded-[var(--radius-lg)] sm:h-[380px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
