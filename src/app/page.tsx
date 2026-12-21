import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Cpu,
  Globe,
  MessageCircle,
  Printer,
  Server,
} from "lucide-react";
import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { JsonLd } from "@/components/JsonLd";
import { pageMeta } from "@/lib/seo";
import { webPageSchema } from "@/lib/schema";
import { Reveal } from "@/components/Reveal";
import { HeroFrame } from "@/components/HeroFrame";
import { contact, featuredProjects, hero, homeServices } from "@/data/site";

const homeTitle = "IT Solutions & IT Support in Hong Kong";
const homeDescription =
  "VK International Limited buys IT hardware, supports offices, and moves office IT from Kin Wing Commercial Building, Tuen Mun, Hong Kong. Call +852 5428 3764.";

export const metadata: Metadata = pageMeta({
  title: homeTitle,
  description: homeDescription,
  path: "/",
});

const serviceIcons = [Server, Globe, Briefcase, Printer, Cpu];

export default function HomePage() {
  return (
    <main>
      <JsonLd data={webPageSchema("/", homeTitle, homeDescription)} />

      {/* HERO BANNER — balanced above-the-fold layout */}
      <section className="relative overflow-hidden bg-background">
        {/* Soft brand-tinted ambient backdrop echoing logo purple-grey & blue */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 65% 55% at 12% 18%, color-mix(in srgb, var(--separator) 18%, transparent), transparent 65%), radial-gradient(ellipse 50% 45% at 88% 75%, color-mix(in srgb, var(--accent) 12%, transparent), transparent 65%)",
          }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
            backgroundSize: "52px 52px",
            maskImage:
              "linear-gradient(to bottom right, rgba(0,0,0,0.65), rgba(0,0,0,0.15) 55%, transparent 85%)",
            WebkitMaskImage:
              "linear-gradient(to bottom right, rgba(0,0,0,0.65), rgba(0,0,0,0.15) 55%, transparent 85%)",
          }}
        />

        <div className="relative mx-auto grid max-w-[1360px] items-center gap-10 px-6 py-10 lg:grid-cols-12 lg:gap-12 lg:px-10 lg:py-12 xl:py-14">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-separator/60 bg-surface-1 px-3.5 py-1.5 font-[family-name:var(--font-jetbrains)] text-[11px] uppercase tracking-[0.08em] text-text shadow-[0_4px_14px_-8px_rgba(92,62,138,0.28)]">
              <span className="h-1.5 w-1.5 rounded-full bg-mark" aria-hidden />
              <span>Hong Kong IT Solutions · Tuen Mun</span>
            </div>

            <h1 className="mt-5 max-w-[15ch] font-[family-name:var(--font-fraunces)] text-[38px] font-medium leading-[1.06] tracking-[-0.025em] text-text sm:text-[48px] xl:text-[54px]">
              IT that shows up{" "}
              <span className="text-accent">when the office needs it.</span>
            </h1>

            <p className="mt-5 max-w-[50ch] text-[15px] leading-[1.65] text-muted sm:text-[16px]">
              {hero.body}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button
                href="/contact"
                className="gap-2 rounded-[8px] px-6 py-3 shadow-[0_10px_24px_-10px_rgba(30,78,156,0.55)]"
              >
                Book a Site Visit
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden />
              </Button>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-[8px] border border-border bg-surface-1 px-5 py-3 text-[15px] font-medium text-text shadow-[0_4px_14px_-10px_rgba(92,62,138,0.25)] transition-colors duration-200 hover:border-separator-strong hover:text-accent"
              >
                View services
              </Link>
              <a
                href={contact.whatsapp}
                className="inline-flex items-center gap-2 whitespace-nowrap px-2 py-2 text-[14px] font-medium text-text"
              >
                <MessageCircle className="h-4 w-4 text-whatsapp" strokeWidth={1.75} aria-hidden />
                <span className="link-underline">{contact.phone}</span>
              </a>
            </div>

            <dl className="mt-8 grid grid-cols-1 gap-4 rounded-xl border border-border bg-surface-1/85 p-4 shadow-[var(--card-shadow)] backdrop-blur-sm sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-border">
              <div className="sm:pr-4">
                <dt className="font-[family-name:var(--font-jetbrains)] text-[10px] uppercase tracking-[0.1em] text-muted">
                  Partnership
                </dt>
                <dd className="mt-1 text-[13px] font-medium leading-snug text-text">
                  Registered Microsoft Partner
                </dd>
              </div>
              <div className="sm:px-4">
                <dt className="font-[family-name:var(--font-jetbrains)] text-[10px] uppercase tracking-[0.1em] text-muted">
                  Procurement
                </dt>
                <dd className="mt-1 text-[13px] font-medium leading-snug text-text">
                  TechData · HP · Dell · Ingram
                </dd>
              </div>
              <div className="sm:pl-4">
                <dt className="font-[family-name:var(--font-jetbrains)] text-[10px] uppercase tracking-[0.1em] text-muted">
                  Hong Kong Desk
                </dt>
                <dd className="mt-1 text-[13px] font-medium leading-snug text-text">
                  Tuen Mun, HK
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-6">
            <HeroFrame />
          </div>
        </div>
      </section>

      <div className="section-sep" aria-hidden />

      {/* CORE SERVICES — Rich intro panel + 5 lifted editorial cards */}
      <section className="mx-auto max-w-[1360px] px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <div className="flex flex-col justify-between rounded-2xl bg-gradient-to-br from-[#16315f] via-[#223e7d] to-[#5a3c8f] p-8 text-white shadow-[0_18px_42px_-18px_rgba(62,40,115,0.5)]">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 font-[family-name:var(--font-jetbrains)] text-[11px] uppercase tracking-[0.09em] text-[#e2d6f8]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#f08ab8]" aria-hidden />
                02 // Core services
              </p>
              <h2 className="mt-5 font-[family-name:var(--font-fraunces)] text-[32px] font-medium leading-[1.1] text-white lg:text-[36px]">
                What we actually do.
              </h2>
              <p className="mt-4 text-[15px] leading-[1.65] text-white/80">
                Five core areas across Hong Kong IT services, web development, delivered projects, office supplies, and enterprise procurement.
              </p>
            </div>
            <Link
              href="/services"
              className="mt-8 inline-flex w-fit items-center gap-2 rounded-[8px] border border-white/25 bg-white/10 px-4 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-white/20"
            >
              All services
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden />
            </Link>
          </div>

          {homeServices.map((item, index) => {
            const Icon = serviceIcons[index] ?? Server;
            return (
              <article
                key={item.title}
                className="group flex h-full flex-col rounded-2xl border border-border bg-surface-1 p-7 shadow-[var(--card-shadow)] transition-all duration-200 hover:-translate-y-0.5 hover:border-separator-strong hover:shadow-[0_16px_36px_-16px_rgba(92,62,138,0.28)]"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-separator/40 bg-surface-2 text-accent transition-colors group-hover:border-separator-strong group-hover:text-mark">
                    <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden />
                  </span>
                  <span className="font-[family-name:var(--font-jetbrains)] text-[12px] tracking-[0.08em] text-muted">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="mt-5 font-[family-name:var(--font-fraunces)] text-[22px] font-medium leading-[1.2] text-text">
                  {item.title}
                </h3>

                {item.body ? (
                  <p className="mt-3 text-[15px] leading-[1.6] text-muted">{item.body}</p>
                ) : null}

                {item.points ? (
                  <ul className="mt-3 space-y-2.5 text-[14.5px] leading-[1.55] text-muted">
                    {item.points.map((point) => (
                      <li key={point} className="flex gap-2.5">
                        <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-separator-strong" aria-hidden />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}

                <Link
                  href={item.href}
                  className="mt-auto inline-flex w-fit items-center gap-1.5 pt-7 text-[14px] font-medium text-accent transition-colors group-hover:text-mark"
                >
                  <span className="link-underline">{item.link}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" strokeWidth={1.75} aria-hidden />
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      <div className="section-sep" aria-hidden />

      {/* ABOUT PREVIEW */}
      <section className="mx-auto grid max-w-[1360px] items-center gap-10 px-6 py-16 lg:grid-cols-12 lg:px-10 lg:py-20">
        <Reveal className="lg:col-span-5">
          <p className="font-[family-name:var(--font-jetbrains)] text-[11px] uppercase tracking-[0.09em] text-mark">
            03 // Our team
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-fraunces)] text-[36px] leading-[1.08] text-text lg:text-[42px]">
            A small team, one address.
          </h2>
          <p className="mt-4 text-[16px] leading-7 text-muted">
            Jobs are scoped in writing: what we will install, when it lands, and who answers if it fails. Remote tickets can be handled with our associate in India, MSP Professionals. Onsite work is done from Hong Kong.
          </p>
          <div className="mt-7">
            <Button href="/about-us" variant="secondary" className="gap-1.5">
              About the company
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden />
            </Button>
          </div>
        </Reveal>
        <div className="grid gap-5 lg:col-span-7 lg:grid-cols-5">
          <div className="overflow-hidden rounded-2xl border border-border bg-surface-1 p-1.5 shadow-[var(--card-shadow)] lg:col-span-3">
            <Image
              src="/images/home/image_2.jpg"
              alt="Modern Hong Kong office with dual-monitor workstations beside a glass-walled server room"
              width={800}
              height={640}
              className="h-[340px] w-full rounded-xl object-cover"
            />
          </div>
          <div className="lg:col-span-2 lg:pt-12">
            <div className="overflow-hidden rounded-2xl border border-border bg-surface-1 p-1.5 shadow-[var(--card-shadow)]">
              <Image
                src="/images/home/image_3.jpg"
                alt="IT engineer checking a structured network switch rack with a laptop"
                width={400}
                height={520}
                className="h-[290px] w-full rounded-xl object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="section-sep" aria-hidden />

      {/* RECENT JOBS */}
      <section className="mx-auto max-w-[1360px] px-6 py-16 lg:px-10 lg:py-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="font-[family-name:var(--font-jetbrains)] text-[11px] uppercase tracking-[0.09em] text-mark">
              04 // Selected work
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-fraunces)] text-[36px] leading-none text-text">
              Recent jobs
            </h2>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-[8px] border border-border bg-surface-1 px-4 py-2 text-[14px] font-medium text-text shadow-[var(--card-shadow)] transition-colors hover:border-separator-strong hover:text-accent"
          >
            All projects
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden />
          </Link>
        </div>

        <div className="mt-8 grid gap-4">
          {featuredProjects.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group grid gap-3 rounded-2xl border border-border bg-surface-1 px-6 py-6 shadow-[var(--card-shadow)] transition-all duration-200 hover:-translate-y-0.5 hover:border-separator-strong lg:grid-cols-12 lg:items-center lg:gap-6"
            >
              <span className="font-[family-name:var(--font-jetbrains)] text-[11px] uppercase tracking-[0.08em] text-mark lg:col-span-3">
                {project.tag}
              </span>
              <span className="font-[family-name:var(--font-fraunces)] text-[22px] text-text transition-colors group-hover:text-accent lg:col-span-5">
                {project.title}
              </span>
              <span className="flex items-center justify-between gap-4 text-[15px] text-muted lg:col-span-4">
                <span>{project.body}</span>
                <ArrowRight className="h-4 w-4 shrink-0 text-accent transition-transform group-hover:translate-x-1" strokeWidth={1.75} aria-hidden />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* BOTTOM CTA BANNER */}
      <section className="mx-auto max-w-[1360px] px-6 pb-20 lg:px-10">
        <div
          id="contact"
          className="flex flex-col items-start justify-between gap-8 rounded-2xl bg-gradient-to-r from-[#16315f] via-[#223e7d] to-[#5a3c8f] px-8 py-12 text-white shadow-[0_20px_50px_-20px_rgba(62,40,115,0.5)] lg:flex-row lg:items-end lg:px-12 lg:py-14"
        >
          <div>
            <p className="font-[family-name:var(--font-jetbrains)] text-[11px] uppercase tracking-[0.1em] text-[#cbbbe8]">
              05 // Get in touch
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-fraunces)] text-[34px] leading-[1.1] text-white lg:text-[42px]">
              Write to the desk.
            </h2>
            <p className="mt-4 max-w-xl text-[15px] leading-7 text-white/80">
              {contact.address}
            </p>
            <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-[15px]">
              <a className="link-underline text-[#d9ccf7]" href={contact.phoneHref}>
                {contact.phone}
              </a>
              <a className="link-underline text-[#d9ccf7]" href={`mailto:${contact.email}`}>
                <span className="break-all sm:break-normal">{contact.email}</span>
              </a>
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-[8px] bg-white px-6 py-3.5 text-[15px] font-medium text-[#16315f] shadow-md transition-transform duration-200 hover:-translate-y-0.5"
          >
            Contact the desk
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden />
          </Link>
        </div>
      </section>
    </main>
  );
}
