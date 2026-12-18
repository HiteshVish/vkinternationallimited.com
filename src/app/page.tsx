import Image from "next/image";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { JsonLd } from "@/components/JsonLd";
import { pageMeta } from "@/lib/seo";
import { webPageSchema } from "@/lib/schema";
import { ContactForm } from "@/components/ContactForm";
import dynamic from "next/dynamic";

const Reveal = dynamic(() => import("@/components/Reveal").then((mod) => mod.Reveal));
import { HeroFrame } from "@/components/HeroFrame";
import { contact, featuredProjects, hero, homeServices } from "@/data/site";

const homeTitle = "IT Solutions & IT Support in Hong Kong";
const homeDescription = "VK International Limited buys IT hardware, supports offices, and moves office IT from Chevalier House, Tsim Sha Tsui, Kowloon, Hong Kong. Call +852 5428 3764.";

export const metadata: Metadata = pageMeta({ title: homeTitle, description: homeDescription, path: "/" });

export default function HomePage() {
  return (
    <main>
      <JsonLd data={webPageSchema("/", homeTitle, homeDescription)} />
      <section className="mx-auto grid max-w-[1360px] items-center gap-10 px-6 py-16 lg:grid-cols-12 lg:gap-14 lg:px-10 lg:py-24">
        <div className="lg:col-span-7">
          <p className="font-[family-name:var(--font-jetbrains)] text-[12px] uppercase tracking-[0.08em] text-mark">{hero.eyebrow}</p>
          <h1 className="mt-5 max-w-[14ch] font-[family-name:var(--font-fraunces)] text-[42px] font-medium leading-[1.05] text-text lg:text-[60px]">{hero.title}</h1>
          <p className="mt-6 max-w-[54ch] text-[17px] leading-[1.6] text-muted">{hero.body}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Button href="/contact" className="px-6 py-3">Book a Site Visit</Button>
            <Link href="/services" className="link-underline border-b border-current text-[15px] text-text">View our services →</Link>
            <a href={contact.whatsapp} className="inline-flex items-center gap-2 text-[15px] text-text">
              <MessageCircle className="h-4 w-4 text-whatsapp" strokeWidth={1.5} aria-hidden />
              <span className="link-underline">WhatsApp: {contact.phone}</span>
            </a>
          </div>
          <p className="mt-8 text-[13px] leading-6 text-muted">
            {contact.address} • {contact.email}
          </p>
        </div>
        <div className="lg:col-span-5">
          <HeroFrame />
        </div>
      </section>

      <div className="border-y border-border">
        <p className="mx-auto max-w-[1360px] px-6 py-3.5 font-[family-name:var(--font-jetbrains)] text-[12px] uppercase tracking-[0.08em] text-muted lg:px-10">Section 02 / Core capabilities</p>
      </div>

      <section className="mx-auto grid max-w-[1360px] lg:grid-cols-5">
        <div className="border-b border-border px-6 py-10 lg:border-b-0 lg:border-r lg:px-8">
          <p className="font-[family-name:var(--font-jetbrains)] text-[12px] uppercase tracking-[0.08em] text-mark">02 // Core services</p>
          <h2 className="mt-4 font-[family-name:var(--font-fraunces)] text-[30px] font-medium leading-[1.1]">What we actually do.</h2>
        </div>
        {homeServices.map((item) => (
          <article key={item.title} className="flex flex-col border-b border-border px-6 py-10 lg:border-b-0 lg:border-r lg:px-8 last:lg:border-r-0">
            <h3 className="font-[family-name:var(--font-fraunces)] text-[22px] leading-[1.15]">{item.title}</h3>
            <p className="mt-3 text-[15px] leading-[1.6] text-muted">{item.body}</p>
            <Link href={item.href} className="link-underline mt-8 text-[15px] text-accent">{item.link} →</Link>
          </article>
        ))}
      </section>

      <section className="mx-auto grid max-w-[1360px] gap-10 border-t border-border px-6 py-20 lg:grid-cols-12 lg:px-10">
        <Reveal className="lg:col-span-5">
          <h2 className="font-[family-name:var(--font-fraunces)] text-[40px] leading-[1.05]">A small team, one address.</h2>
          <p className="mt-4 text-[16px] leading-7 text-muted">
            Jobs are scoped in writing: what we will install, when it lands, and who answers if it fails. Remote tickets can be handled with our associate in India, MSP Professionals. Onsite work is done from Hong Kong.
          </p>
          <div className="mt-6">
            <Button href="/about-us" variant="secondary">About the company</Button>
          </div>
        </Reveal>
        <div className="grid gap-4 lg:col-span-7 lg:grid-cols-5">
          <div className="lg:col-span-3">
            {/* TODO: Replace with real photo of an installation or server room we completed. */}
            <Image src="/images/home/image_2.png" alt="Placeholder of office equipment, pending a real installation photo" width={800} height={640} className="h-[360px] w-full object-cover" />
          </div>
          <div className="lg:col-span-2 lg:pt-16">
            {/* TODO: Replace with real photo of a technician on site. */}
            <Image src="/images/home/image_3.png" alt="Placeholder of a person at a rack, pending a real team photo" width={400} height={520} className="h-[280px] w-full object-cover" />
          </div>
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto max-w-[1360px] px-6 py-16 lg:px-10">
          <div className="flex items-end justify-between gap-6">
            <h2 className="font-[family-name:var(--font-fraunces)] text-[36px] leading-none">Recent jobs</h2>
            <Button href="/projects" variant="secondary">All projects</Button>
          </div>
          <div className="mt-8 divide-y divide-border border-y border-border">
            {featuredProjects.map((project) => (
              <Link key={project.slug} href={`/projects/${project.slug}`} className="grid gap-2 py-6 lg:grid-cols-12 lg:items-baseline">
                <span className="font-[family-name:var(--font-jetbrains)] text-[12px] uppercase tracking-[0.08em] text-muted lg:col-span-3">{project.tag}</span>
                <span className="font-[family-name:var(--font-fraunces)] text-[24px] lg:col-span-5">{project.title}</span>
                <span className="text-[15px] text-muted lg:col-span-4">{project.body}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border">
        <div id="contact" className="mx-auto grid max-w-[1360px] gap-12 px-6 py-16 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-5">
            <h2 className="font-[family-name:var(--font-fraunces)] text-[36px] leading-[1.1]">Write to the desk.</h2>
            <p className="mt-4 text-[16px] leading-7 text-muted">{contact.address}</p>
            <p className="mt-2"><a className="link-underline text-accent" href={contact.phoneHref}>{contact.phone}</a></p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
}
