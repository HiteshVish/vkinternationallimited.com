import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Button } from "@/components/Button";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { faqs, models } from "@/data/content";
import { serviceDetails } from "@/data/serviceDetails";
import { breadcrumbSchema, faqSchema, serviceSchema, webPageSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

const title = "IT Support, Maintenance & Office IT Services in Hong Kong";
const description = "Remote and onsite IT support, maintenance contracts, office relocation, and hardware setup from VK International Limited in Tuen Mun, Hong Kong.";
const publishedFaqs = faqs.filter((item) => !item.a.includes("[CONFIRM]"));

export const metadata: Metadata = pageMeta({ title, description, path: "/services" });

export default function ServicesPage() {
  return (
    <main className="overflow-hidden">
      <JsonLd data={webPageSchema("/services", title, description)} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }])} />
      <JsonLd data={faqSchema(publishedFaqs)} />
      {serviceDetails.map((item) => <JsonLd key={item.slug} data={serviceSchema(item.title, item.description)} />)}

      <section className="relative isolate overflow-hidden border-b border-border bg-surface-1">
        <div aria-hidden="true" className="pointer-events-none absolute -left-40 -top-40 h-[30rem] w-[30rem] rounded-full bg-accent/10 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-48 right-0 h-[28rem] w-[28rem] rounded-full bg-mark/10 blur-3xl" />
        <div className="relative mx-auto max-w-[1200px] px-5 pb-16 pt-8 lg:px-8 lg:pb-24 lg:pt-12">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Services", path: "/services" }]} />
          <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
            <div>
              <p className="font-[family-name:var(--font-jetbrains)] text-[11px] uppercase tracking-[0.17em] text-mark">Services · Hong Kong</p>
              <h1 className="mt-5 max-w-3xl font-[family-name:var(--font-fraunces)] text-[clamp(2.7rem,6vw,5.1rem)] leading-[0.98] tracking-[-0.035em] text-text">
                Office IT, handled from first setup to ongoing support.
              </h1>
              <p className="mt-6 max-w-xl text-[16px] leading-7 text-muted md:text-[18px]">
                VK International helps Hong Kong offices source equipment, solve IT problems, move their setup, and plan ongoing maintenance—all coordinated from Tuen Mun.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-5">
                <Button href="/contact" className="gap-2">
                  Talk about a job <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Link href="/procurement" className="inline-flex items-center gap-2 text-sm font-medium text-text transition-colors hover:text-accent">
                  Browse procurement <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <aside className="rounded-[var(--radius-xl)] border border-border bg-background p-5 shadow-[var(--card-shadow)] sm:p-7" aria-label="How the Hong Kong service desk works">
              <p className="font-[family-name:var(--font-jetbrains)] text-[10px] uppercase tracking-[0.14em] text-mark">A practical approach</p>
              <h2 className="mt-2 font-[family-name:var(--font-fraunces)] text-2xl text-text sm:text-3xl">Clear scope. The right kind of help.</h2>
              <ul className="mt-5 space-y-4">
                {[
                  "Remote help when the issue can be handled online.",
                  "Onsite visits for hands-on work and office setups.",
                  "A written scope and quote before work begins.",
                ].map((point, index) => (
                  <li key={point} className="flex items-start gap-3 border-t border-border pt-4">
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-container text-accent">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span className="text-sm leading-6 text-muted">{point}</span>
                    <span className="ml-auto font-[family-name:var(--font-jetbrains)] text-[10px] text-muted">{String(index + 1).padStart(2, "0")}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-5 py-16 lg:px-8 lg:py-24">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="font-[family-name:var(--font-jetbrains)] text-[11px] uppercase tracking-[0.16em] text-mark">What we do</p>
            <h2 className="mt-3 max-w-2xl font-[family-name:var(--font-fraunces)] text-4xl leading-tight text-text sm:text-5xl">
              Practical support for the whole office.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-muted sm:text-base">Choose a service to see what’s included and how the work is arranged.</p>
        </div>

        <ul className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {serviceDetails.map((item, index) => (
            <li key={item.slug}>
              <Link
                href={`/services/${item.slug}`}
                className="group flex h-full flex-col rounded-[var(--radius-xl)] border border-border bg-surface-1 p-5 shadow-[var(--card-shadow)] transition-all hover:-translate-y-0.5 hover:border-separator-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="font-[family-name:var(--font-jetbrains)] text-[10px] uppercase tracking-[0.12em] text-mark">Service {String(index + 1).padStart(2, "0")}</span>
                  <ArrowUpRight className="h-4 w-4 text-muted transition-colors group-hover:text-accent" aria-hidden="true" />
                </div>
                <h3 className="mt-6 font-[family-name:var(--font-fraunces)] text-[23px] leading-tight text-text">{item.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-muted sm:text-[15px]">{item.description}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-accent">
                  View service <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-y border-border bg-surface-1">
        <div className="mx-auto max-w-[1200px] px-5 py-16 lg:px-8 lg:py-24">
          <div className="max-w-2xl">
            <p className="font-[family-name:var(--font-jetbrains)] text-[11px] uppercase tracking-[0.16em] text-mark">Choose a support model</p>
            <h2 className="mt-3 font-[family-name:var(--font-fraunces)] text-4xl leading-tight text-text sm:text-5xl">One-off, ongoing, or as needed.</h2>
          </div>
          <div className="mt-9 grid gap-4 md:grid-cols-3">
            {models.map((model, index) => (
              <article key={model.title} className="rounded-[var(--radius-xl)] border border-border bg-background p-5 shadow-[var(--card-shadow)] sm:p-6">
                <p className="font-[family-name:var(--font-jetbrains)] text-[10px] uppercase tracking-[0.12em] text-mark">Option {String(index + 1).padStart(2, "0")}</p>
                <h3 className="mt-4 font-[family-name:var(--font-fraunces)] text-2xl text-text">{model.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted sm:text-[15px]">{model.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-5 py-16 lg:px-8 lg:py-20">
        <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14">
          <div>
            <p className="font-[family-name:var(--font-jetbrains)] text-[11px] uppercase tracking-[0.16em] text-mark">Questions & answers</p>
            <h2 className="mt-3 font-[family-name:var(--font-fraunces)] text-4xl leading-tight text-text sm:text-5xl">Before we get started.</h2>
            <p className="mt-4 text-[15px] leading-7 text-muted">A few useful details about working with the Hong Kong desk.</p>
          </div>
          <FaqList items={publishedFaqs} />
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-5 pb-16 lg:px-8 lg:pb-20">
        <div className="relative isolate overflow-hidden rounded-[var(--radius-xl)] bg-gradient-to-br from-[#16315f] via-[#223e7d] to-[#5a3c8f] px-6 py-9 text-white shadow-[0_18px_42px_-18px_rgba(62,40,115,0.5)] sm:px-9 sm:py-11 lg:px-12">
          <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full border border-white/10" />
          <div className="relative flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="font-[family-name:var(--font-jetbrains)] text-[10px] uppercase tracking-[0.15em] text-white/70">A clear next step</p>
              <h2 className="mt-3 font-[family-name:var(--font-fraunces)] text-3xl leading-tight sm:text-4xl">Tell us what your office needs.</h2>
              <p className="mt-3 text-sm leading-6 text-white/80 sm:text-base">Describe the issue, equipment, or timeline. We’ll help you work out what comes next.</p>
            </div>
            <Button href="/contact" className="shrink-0 gap-2 bg-white text-[#16315f] hover:bg-white/90">
              Contact the desk <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
