import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, Building2, Cable, Laptop, Monitor, Printer, Server, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Button } from "@/components/Button";
import { JsonLd } from "@/components/JsonLd";
import { catalog, procSteps } from "@/data/content";
import { breadcrumbSchema, serviceSchema, webPageSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

const title = "IT Hardware Procurement in Hong Kong";
const description = "VK International Limited sources, checks, and delivers laptops, servers, and network gear for offices in Tuen Mun and across Hong Kong.";

export const metadata: Metadata = pageMeta({ title, description, path: "/procurement" });

const catalogIcons: Record<(typeof catalog)[number]["title"], LucideIcon> = {
  "Laptops & Desktops": Laptop,
  "Servers & Networking": Server,
  "Monitors & Peripherals": Monitor,
  "Printers & Toners": Printer,
  "Accessories & Cables": Cable,
  "Office Furniture & Stationery": Building2,
};

export default function ProcurementPage() {
  return (
    <main className="overflow-hidden">
      <JsonLd data={webPageSchema("/procurement", title, description)} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Procurement", path: "/procurement" }])} />
      <JsonLd data={serviceSchema(title, description)} />

      <section className="relative isolate overflow-hidden border-b border-border bg-surface-1">
        <div aria-hidden="true" className="pointer-events-none absolute -right-36 -top-40 h-[30rem] w-[30rem] rounded-full bg-accent/10 blur-3xl" />
        <div className="relative mx-auto max-w-[1200px] px-5 pb-16 pt-8 lg:px-8 lg:pb-24 lg:pt-12">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Procurement", path: "/procurement" }]} />
          <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
            <div>
              <p className="font-[family-name:var(--font-jetbrains)] text-[11px] uppercase tracking-[0.17em] text-mark">Hardware procurement · Hong Kong</p>
              <h1 className="mt-5 max-w-3xl font-[family-name:var(--font-fraunces)] text-[clamp(2.7rem,6vw,5.1rem)] leading-[0.98] tracking-[-0.035em] text-text">
                Hardware that arrives ready to work.
              </h1>
              <p className="mt-6 max-w-xl text-[16px] leading-7 text-muted md:text-[18px]">
                Tell us the seat count, the brands you use, and when the desks need to be ready. We quote first, then source and check the equipment before delivery.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-5">
                <Button href="/contact" className="gap-2">
                  Request a quote <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Link href="/services" className="inline-flex items-center gap-2 text-sm font-medium text-text transition-colors hover:text-accent">
                  Explore IT services <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <aside className="relative overflow-hidden rounded-[var(--radius-xl)] border border-border bg-background p-5 shadow-[var(--card-shadow)] sm:p-7" aria-label="What to include in a procurement request">
              <div aria-hidden="true" className="absolute -right-12 -top-14 h-40 w-40 rounded-full bg-mark/10 blur-2xl" />
              <div className="relative">
                <p className="font-[family-name:var(--font-jetbrains)] text-[10px] uppercase tracking-[0.14em] text-mark">Your procurement brief</p>
                <h2 className="mt-2 font-[family-name:var(--font-fraunces)] text-2xl text-text sm:text-3xl">A few details help us quote accurately.</h2>
                <ul className="mt-6 space-y-4">
                  {[
                    ["01", "What you need", "Devices, network gear, or office equipment."],
                    ["02", "Your setup", "Seat count and brands already in use."],
                    ["03", "Your timeline", "The date the equipment needs to be ready."],
                  ].map(([number, heading, body]) => (
                    <li key={number} className="flex gap-3 border-t border-border pt-4">
                      <span className="font-[family-name:var(--font-jetbrains)] text-[11px] text-mark">{number}</span>
                      <span>
                        <span className="block text-sm font-semibold text-text">{heading}</span>
                        <span className="mt-1 block text-sm leading-5 text-muted">{body}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-5 py-16 lg:px-8 lg:py-24">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="font-[family-name:var(--font-jetbrains)] text-[11px] uppercase tracking-[0.16em] text-mark">What we can source</p>
            <h2 className="mt-3 font-[family-name:var(--font-fraunces)] text-4xl leading-tight text-text sm:text-5xl">The kit your office depends on.</h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-muted sm:text-base">Equipment is quoted for your requirements, not selected from a one-size-fits-all price list.</p>
        </div>

        <ul className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {catalog.map((item, index) => {
            const Icon = catalogIcons[item.title];
            return (
              <li key={item.title} className="group rounded-[var(--radius-xl)] border border-border bg-surface-1 p-5 shadow-[var(--card-shadow)] transition-all hover:-translate-y-0.5 hover:border-separator-strong sm:p-6">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-lg)] border border-separator/40 bg-surface-2 text-accent transition-colors group-hover:text-mark">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-[family-name:var(--font-jetbrains)] text-[11px] tracking-[0.12em] text-muted">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-5 font-[family-name:var(--font-fraunces)] text-[23px] leading-tight text-text">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted sm:text-[15px]">{item.body}</p>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="border-y border-border bg-surface-1">
        <div className="mx-auto max-w-[1200px] px-5 py-16 lg:px-8 lg:py-24">
          <div className="max-w-2xl">
            <p className="font-[family-name:var(--font-jetbrains)] text-[11px] uppercase tracking-[0.16em] text-mark">From request to setup</p>
            <h2 className="mt-3 font-[family-name:var(--font-fraunces)] text-4xl leading-tight text-text sm:text-5xl">A clear route from quote to desk.</h2>
          </div>
          <ol className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {procSteps.map((step) => (
              <li key={step.n} className="border-t border-border pt-5">
                <span className="font-[family-name:var(--font-jetbrains)] text-xs tracking-[0.12em] text-mark">{step.n}</span>
                <h3 className="mt-4 font-[family-name:var(--font-fraunces)] text-[22px] leading-tight text-text">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-5 py-16 lg:px-8 lg:py-20">
        <div className="relative isolate overflow-hidden rounded-[var(--radius-xl)] bg-gradient-to-br from-[#16315f] via-[#223e7d] to-[#5a3c8f] px-6 py-9 text-white shadow-[0_18px_42px_-18px_rgba(62,40,115,0.5)] sm:px-9 sm:py-11 lg:px-12">
          <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full border border-white/10" />
          <div className="relative flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="font-[family-name:var(--font-jetbrains)] text-[10px] uppercase tracking-[0.15em] text-white/70">Start with your list</p>
              <h2 className="mt-3 font-[family-name:var(--font-fraunces)] text-3xl leading-tight sm:text-4xl">Tell us what your team needs.</h2>
              <p className="mt-3 text-sm leading-6 text-white/80 sm:text-base">Send quantities if you have them. If not, describe the office and we’ll work through the details with you.</p>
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
