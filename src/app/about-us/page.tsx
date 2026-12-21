import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Button } from "@/components/Button";
import { JsonLd } from "@/components/JsonLd";
import { LiteYouTube } from "@/components/LiteYouTube";
import { contact } from "@/data/site";
import { principles } from "@/data/content";
import { howWeWork, reviews, videos } from "@/data/trust";
import { breadcrumbSchema, reviewSchema, videoObjectSchema, webPageSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

const title = "About VK International, IT Company in Tuen Mun";
const description = "VK International Limited is an IT company at Unit 212, 2/F, Kin Wing Commercial Building, 24-30 Kin Wing Street, Tuen Mun, Hong Kong. Hardware, support, and office moves. Call +852 5428 3764.";

export const metadata: Metadata = pageMeta({ title, description, path: "/about-us" });

export default function AboutPage() {
  return (
    <main className="overflow-hidden">
      <JsonLd data={webPageSchema("/about-us", title, description)} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "About", path: "/about-us" }])} />

      <section className="relative isolate overflow-hidden border-b border-border bg-surface-1">
        <div aria-hidden="true" className="pointer-events-none absolute -right-36 -top-40 h-[30rem] w-[30rem] rounded-full bg-accent/10 blur-3xl" />
        <div className="relative mx-auto max-w-[1200px] px-5 pb-16 pt-8 lg:px-8 lg:pb-24 lg:pt-12">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "About", path: "/about-us" }]} />
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <p className="font-[family-name:var(--font-jetbrains)] text-[11px] uppercase tracking-[0.17em] text-mark">
                About VK International <span className="text-muted">· Tuen Mun, Hong Kong</span>
              </p>
              <h1 className="mt-5 max-w-3xl font-[family-name:var(--font-fraunces)] text-[clamp(2.7rem,6vw,5.25rem)] leading-[0.98] tracking-[-0.035em] text-text">
                Practical IT.
                <br />
                <span className="text-accent">People who follow through.</span>
              </h1>
              <p className="mt-6 max-w-xl text-[16px] leading-7 text-muted md:text-[18px]">
                We source, install, support, and move office IT from our base in Tuen Mun. For work that suits remote delivery, our associate MSP Professionals can help from India—with the Hong Kong team coordinating the job.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-5">
                <Button href="/contact" className="gap-2">
                  Talk to our team <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <a href={contact.maps} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-medium text-text transition-colors hover:text-accent">
                  Find our office <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
              <div className="mt-9 flex flex-wrap gap-x-7 gap-y-3 border-t border-border pt-5">
                <p className="flex items-center gap-2 text-sm text-muted">
                  <MapPin className="h-4 w-4 text-mark" aria-hidden="true" />
                  Tuen Mun · Hong Kong
                </p>
                <p className="text-sm text-muted">Onsite delivery · Remote support</p>
              </div>
            </div>

            <figure className="relative mx-auto w-full max-w-[560px]">
              <div aria-hidden="true" className="absolute -left-3 -top-3 h-full w-full rounded-[var(--radius-xl)] border border-separator/60 sm:-left-5 sm:-top-5" />
              <div className="relative aspect-[1.12/1] overflow-hidden rounded-[var(--radius-xl)] border border-border bg-surface-2 p-2 shadow-[var(--card-shadow)] sm:p-3">
                <div className="relative h-full overflow-hidden rounded-[var(--radius-lg)]">
                  <Image
                    src="/images/about/image_1.jpg"
                    alt="Two IT specialists reviewing a network diagram together in a bright Hong Kong office"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 46vw"
                    className="object-cover object-[52%_35%]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#10192b]/75 via-transparent to-[#10192b]/5" />
                  <figcaption className="absolute inset-x-4 bottom-4 rounded-[var(--radius-lg)] border border-white/20 bg-[#141229]/75 px-4 py-3 text-white backdrop-blur-md sm:inset-x-5 sm:bottom-5 sm:px-5">
                    <p className="font-[family-name:var(--font-jetbrains)] text-[10px] uppercase tracking-[0.12em] text-white/70">Hong Kong desk</p>
                    <p className="mt-1 text-sm font-medium">Local coordination, from Tuen Mun</p>
                  </figcaption>
                </div>
              </div>
            </figure>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-5 py-16 lg:px-8 lg:py-24">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <div>
            <p className="font-[family-name:var(--font-jetbrains)] text-[11px] uppercase tracking-[0.16em] text-mark">What guides us</p>
            <h2 className="mt-3 max-w-md font-[family-name:var(--font-fraunces)] text-4xl leading-tight text-text sm:text-5xl">
              Good work is clear from the start.
            </h2>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {principles.map((item, index) => (
              <li key={item.title} className="rounded-[var(--radius-xl)] border border-border bg-surface-1 p-5 shadow-[var(--card-shadow)] sm:p-6">
                <p className="font-[family-name:var(--font-jetbrains)] text-[10px] uppercase tracking-[0.14em] text-mark">
                  {String(index + 1).padStart(2, "0")} / Principle
                </p>
                <h3 className="mt-4 font-[family-name:var(--font-fraunces)] text-2xl text-text">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted sm:text-[15px]">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-y border-border bg-surface-1">
        <div className="mx-auto max-w-[1200px] px-5 py-16 lg:px-8 lg:py-24">
          <div className="max-w-2xl">
            <p className="font-[family-name:var(--font-jetbrains)] text-[11px] uppercase tracking-[0.16em] text-mark">A straightforward process</p>
            <h2 className="mt-3 font-[family-name:var(--font-fraunces)] text-4xl leading-tight text-text sm:text-5xl">
              From the first conversation to handover.
            </h2>
          </div>
          <ol className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {howWeWork.map((step, index) => (
              <li key={step.title} className="border-t border-border pt-5">
                <span className="font-[family-name:var(--font-jetbrains)] text-xs tracking-[0.12em] text-mark">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 font-[family-name:var(--font-fraunces)] text-[22px] leading-tight text-text">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-5 py-16 lg:px-8 lg:py-20">
        <div className="grid gap-8 rounded-[var(--radius-xl)] border border-border bg-surface-1 p-6 shadow-[var(--card-shadow)] sm:p-9 lg:grid-cols-[1fr_auto] lg:items-center lg:p-10">
          <div className="max-w-2xl">
            <p className="font-[family-name:var(--font-jetbrains)] text-[11px] uppercase tracking-[0.16em] text-mark">Our office</p>
            <h2 className="mt-3 font-[family-name:var(--font-fraunces)] text-3xl leading-tight text-text sm:text-4xl">
              A local base in Tuen Mun.
            </h2>
            <p className="mt-3 text-sm leading-6 text-muted sm:text-base sm:leading-7">{contact.address}</p>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
              <a href={contact.phoneHref} className="text-sm font-medium text-accent hover:underline">{contact.phone}</a>
              <Link href="/partners" className="inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline">
                Meet our partners <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
          <Button href="/contact" className="w-fit shrink-0">Contact the Hong Kong desk</Button>
        </div>
      </section>

      {reviews.length > 0 ? (
        <section className="mx-auto max-w-[1200px] px-5 py-12 lg:px-8">
          <h2 className="font-[family-name:var(--font-fraunces)] text-[32px]">What clients wrote</h2>
          {reviews.map((review) => (
            <blockquote key={review.date + review.author} className="mt-4 text-[16px] leading-7">
              <JsonLd data={reviewSchema(review)} />
              <p>{review.body}</p>
              <footer className="mt-2 text-muted">{review.author}</footer>
            </blockquote>
          ))}
        </section>
      ) : null}
      {videos.map((video) => {
        const id = video.url.split("v=")[1] ?? "";
        return (
          <section key={video.url} className="mx-auto mt-8 max-w-[1200px] px-5 lg:px-8">
            <JsonLd data={videoObjectSchema(video)} />
            <LiteYouTube id={id} title={video.title} />
          </section>
        );
      })}
    </main>
  );
}
