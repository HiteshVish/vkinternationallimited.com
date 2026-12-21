import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, MapPin, Network } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Button } from "@/components/Button";
import { JsonLd } from "@/components/JsonLd";
import { contact, logos } from "@/data/site";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

const title = "IT Partners and MSP Professionals";
const description = "VK International Limited works with MSP Professionals in Kishtwar, India, on remote IT support for offices in Hong Kong. Phone +91 8716917956.";
const partners = logos.filter((item) => !item.name.startsWith("[CONFIRM]"));

export const metadata: Metadata = pageMeta({ title, description, path: "/partners" });

export default function PartnersPage() {
  return (
    <main className="overflow-hidden">
      <JsonLd data={webPageSchema("/partners", title, description)} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Partners", path: "/partners" }])} />
      <section className="relative isolate overflow-hidden border-b border-border bg-surface-1">
        <div aria-hidden="true" className="pointer-events-none absolute -right-36 -top-40 h-[30rem] w-[30rem] rounded-full bg-accent/10 blur-3xl" />
        <div className="relative mx-auto max-w-[1200px] px-5 pb-16 pt-8 lg:px-8 lg:pb-24 lg:pt-12">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Partners", path: "/partners" }]} />
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <p className="font-[family-name:var(--font-jetbrains)] text-[11px] uppercase tracking-[0.17em] text-mark">
                Our network <span className="text-muted">· Local delivery, connected support</span>
              </p>
              <h1 className="mt-5 max-w-3xl font-[family-name:var(--font-fraunces)] text-[clamp(2.7rem,6vw,5.25rem)] leading-[0.98] tracking-[-0.035em] text-text">
                The right people,
                <br />
                <span className="text-accent">wherever work happens.</span>
              </h1>
              <p className="mt-6 max-w-xl text-[16px] leading-7 text-muted md:text-[18px]">
                VK International coordinates IT work from Hong Kong. When a job suits remote delivery, our associate MSP Professionals can support the work from India—while local engineers remain available for onsite visits.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-5">
                <Button href="/contact" className="gap-2">
                  Talk to our team <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Link href="#partners" className="inline-flex items-center gap-2 text-sm font-medium text-text transition-colors hover:text-accent">
                  Meet our partners <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
              <div className="mt-9 flex flex-wrap gap-x-7 gap-y-3 border-t border-border pt-5">
                <p className="flex items-center gap-2 text-sm text-muted">
                  <MapPin className="h-4 w-4 text-mark" aria-hidden="true" />
                  Onsite · Hong Kong
                </p>
                <p className="flex items-center gap-2 text-sm text-muted">
                  <Network className="h-4 w-4 text-mark" aria-hidden="true" />
                  Remote · India
                </p>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[560px]">
              <div className="absolute -left-3 -top-3 h-full w-full rounded-[var(--radius-xl)] border border-separator/60 sm:-left-5 sm:-top-5" aria-hidden="true" />
              <div className="relative overflow-hidden rounded-[var(--radius-xl)] border border-border bg-background p-5 shadow-[var(--card-shadow)] sm:p-7">
                <div className="flex items-center justify-between gap-4 border-b border-border pb-4">
                  <div>
                    <p className="font-[family-name:var(--font-jetbrains)] text-[10px] uppercase tracking-[0.15em] text-muted">Connected delivery</p>
                    <p className="mt-1 text-sm font-medium text-text">One coordinated support network</p>
                  </div>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-container text-accent">
                    <Network className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>

                <div className="mt-6 grid grid-cols-1 items-center gap-3 sm:grid-cols-[1fr_auto_1fr] sm:gap-2">
                  <div className="rounded-[var(--radius-lg)] border border-border bg-surface-1 p-4">
                    <span className="font-[family-name:var(--font-jetbrains)] text-[10px] uppercase tracking-[0.12em] text-mark">01 · Local</span>
                    <p className="mt-3 font-[family-name:var(--font-fraunces)] text-2xl text-text">Hong Kong</p>
                    <p className="mt-1 text-xs leading-5 text-muted">Onsite engineering · Tuen Mun</p>
                  </div>
                  <div className="flex justify-center text-separator-strong" aria-hidden="true">
                    <ArrowDown className="h-5 w-5 sm:hidden" />
                    <ArrowRight className="hidden h-5 w-5 sm:block" />
                  </div>
                  <div className="rounded-[var(--radius-lg)] border border-border bg-surface-1 p-4">
                    <span className="font-[family-name:var(--font-jetbrains)] text-[10px] uppercase tracking-[0.12em] text-mark">02 · Remote</span>
                    <p className="mt-3 font-[family-name:var(--font-fraunces)] text-2xl text-text">India</p>
                    <p className="mt-1 text-xs leading-5 text-muted">MSP Professionals · Kishtwar</p>
                  </div>
                </div>
                <p className="mt-5 border-t border-border pt-4 text-xs leading-5 text-muted">
                  The right delivery model depends on the scope. We’ll confirm who is handling each part before work begins.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="partners" aria-labelledby="partners-title" className="mx-auto max-w-[1200px] px-5 py-16 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="font-[family-name:var(--font-jetbrains)] text-[11px] uppercase tracking-[0.16em] text-mark">The people behind the work</p>
          <h2 id="partners-title" className="mt-3 font-[family-name:var(--font-fraunces)] text-4xl leading-tight text-text sm:text-5xl">
            Good partnerships make better support.
          </h2>
          <p className="mt-4 text-[16px] leading-7 text-muted">
            A focused partner network lets us match the work to the right team without losing local coordination.
          </p>
        </div>

        <div className="mt-9 grid gap-5 md:grid-cols-2">
          {partners.map((item, index) => {
            const isMsp = item.name === "MSP Professionals";
            return (
              <article key={item.name} className="group relative overflow-hidden rounded-[var(--radius-xl)] border border-border bg-surface-1 p-6 shadow-[var(--card-shadow)] transition duration-300 hover:-translate-y-1 hover:border-separator-strong motion-reduce:transition-none sm:p-8">
                <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full border border-separator/30 transition-transform duration-500 group-hover:scale-125 motion-reduce:transition-none" />
                <div className="relative">
                  <div className="flex items-center justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-[var(--radius-lg)] bg-accent-container font-[family-name:var(--font-jetbrains)] text-sm text-accent">
                      {isMsp ? "MSP" : "VK"}
                    </span>
                    <span className="rounded-full border border-border px-3 py-1.5 font-[family-name:var(--font-jetbrains)] text-[9px] uppercase tracking-[0.12em] text-muted">
                      {isMsp ? "Remote IT support" : "India partner"}
                    </span>
                  </div>
                  <p className="mt-7 font-[family-name:var(--font-jetbrains)] text-[10px] uppercase tracking-[0.14em] text-muted">
                    Partner · {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-2 break-words font-[family-name:var(--font-fraunces)] text-[26px] leading-tight text-text sm:text-[30px]">
                    {item.name}
                  </h3>
                  <p className="mt-3 max-w-lg text-sm leading-6 text-muted sm:text-[15px]">
                    {isMsp ? "Remote IT support for work that can be delivered off-site, coordinated with our Hong Kong team." : item.note}
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                    <span className="text-xs text-muted">
                      {isMsp ? "Kishtwar · Jammu and Kashmir, India" : "India"}
                    </span>
                    {isMsp ? (
                      <a href={contact.indiaPhoneHref} className="text-sm font-medium text-accent hover:underline">
                        Call {contact.indiaPhone}
                      </a>
                    ) : (
                      <span className="text-xs font-medium text-text">Working in partnership</span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="border-y border-border bg-surface-1">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-5 py-14 lg:grid-cols-[0.8fr_1.2fr] lg:px-8 lg:py-20">
          <div>
            <p className="font-[family-name:var(--font-jetbrains)] text-[11px] uppercase tracking-[0.16em] text-mark">How we work together</p>
            <h2 className="mt-3 max-w-md font-[family-name:var(--font-fraunces)] text-3xl leading-tight text-text sm:text-4xl">
              Clear roles. One joined-up plan.
            </h2>
          </div>
          <ol className="divide-y divide-border border-y border-border">
            <li className="grid gap-2 py-5 sm:grid-cols-[4rem_1fr] sm:gap-4">
              <span className="font-[family-name:var(--font-jetbrains)] text-xs text-mark">01</span>
              <div>
                <h3 className="font-medium text-text">We scope the work with you</h3>
                <p className="mt-1 text-sm leading-6 text-muted">The task, timing, and expected handover are agreed before work starts.</p>
              </div>
            </li>
            <li className="grid gap-2 py-5 sm:grid-cols-[4rem_1fr] sm:gap-4">
              <span className="font-[family-name:var(--font-jetbrains)] text-xs text-mark">02</span>
              <div>
                <h3 className="font-medium text-text">We choose the right delivery model</h3>
                <p className="mt-1 text-sm leading-6 text-muted">Onsite work stays with the Hong Kong team; suitable remote work can be coordinated with our associate.</p>
              </div>
            </li>
            <li className="grid gap-2 py-5 sm:grid-cols-[4rem_1fr] sm:gap-4">
              <span className="font-[family-name:var(--font-jetbrains)] text-xs text-mark">03</span>
              <div>
                <h3 className="font-medium text-text">You stay in control</h3>
                <p className="mt-1 text-sm leading-6 text-muted">We keep responsibilities clear, and your systems and administrator access remain yours.</p>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-5 py-16 lg:px-8 lg:py-24">
        <div className="relative overflow-hidden rounded-[var(--radius-xl)] bg-accent px-6 py-10 text-on-accent sm:px-10 sm:py-12 lg:px-14 lg:py-14">
          <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-24 h-72 w-72 rounded-full border border-on-accent/15" />
          <div className="relative grid items-end gap-8 lg:grid-cols-[1fr_auto]">
            <div className="max-w-2xl">
              <p className="font-[family-name:var(--font-jetbrains)] text-[10px] uppercase tracking-[0.16em] text-on-accent/75">A practical next step</p>
              <h2 className="mt-3 font-[family-name:var(--font-fraunces)] text-3xl leading-tight sm:text-4xl lg:text-5xl">
                Need support across locations?
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-6 text-on-accent/80 sm:text-base sm:leading-7">
                Tell us what needs doing and where. We’ll help decide whether it calls for an onsite visit, remote support, or both.
              </p>
            </div>
            <Link href="/contact" className="inline-flex w-fit shrink-0 items-center gap-2 rounded-[6px] bg-on-accent px-4 py-2.5 text-[15px] font-medium text-accent transition-opacity duration-200 hover:opacity-90">
              Contact the team <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
