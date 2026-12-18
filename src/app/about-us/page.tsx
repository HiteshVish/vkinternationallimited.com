import type { Metadata } from "next";
import Image from "next/image";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactForm } from "@/components/ContactForm";
import { JsonLd } from "@/components/JsonLd";
import { contact, logos } from "@/data/site";
import { principles } from "@/data/content";
import { howWeWork, reviews, team, videos } from "@/data/trust";
import { LiteYouTube } from "@/components/LiteYouTube";
import { reviewSchema, videoObjectSchema } from "@/lib/schema";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

const title = "About VK International, IT Company in Tsim Sha Tsui";
const description = "VK International Limited is an IT company at Unit 308, Chevalier House, Tsim Sha Tsui, Kowloon. Hardware, support, and office moves. Call +852 5428 3764.";

export const metadata: Metadata = pageMeta({ title, description, path: "/about-us" });

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-[1200px] px-5 py-14 lg:px-8">
      <JsonLd data={webPageSchema("/about-us", title, description)} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "About", path: "/about-us" }])} />
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "About", path: "/about-us" }]} />
      <div className="grid gap-10 lg:grid-cols-12">
        <h1 className="font-[family-name:var(--font-fraunces)] text-[44px] leading-[1.05] lg:col-span-7 lg:text-[64px]">We work from Chevalier House.</h1>
        <p className="text-[18px] leading-7 text-muted lg:col-span-5 lg:pt-6">VK International Limited buys, installs, and looks after office IT. Remote work can be shared with MSP Professionals in India. Someone in Hong Kong still owns the job.</p>
      </div>
      <div className="mt-12 grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          {/* TODO: Replace with a real photo of the team or the Unit 308 office. */}
          <Image src="/images/about/image_1.png" alt="Placeholder image until a real office photograph is supplied" width={900} height={560} className="h-[380px] w-full object-cover" />
        </div>
        <div className="border-t border-border pt-6 lg:col-span-4 lg:col-start-9 lg:border-t-0 lg:pt-16">
          <p className="font-[family-name:var(--font-jetbrains)] text-[12px] uppercase tracking-[0.08em] text-muted">Address</p>
          <p className="mt-3 text-[16px] leading-7">{contact.address}</p>
          <p className="mt-3"><a className="link-underline text-accent" href={contact.phoneHref}>{contact.phone}</a></p>
        </div>
      </div>
      <ul className="mt-16 grid gap-8 border-t border-border pt-10 md:grid-cols-2">
        {principles.map((item) => (
          <li key={item.title} className="border-t border-border pt-4">
            <h2 className="font-[family-name:var(--font-fraunces)] text-[26px]">{item.title}</h2>
            <p className="mt-2 text-[16px] leading-7 text-muted">{item.body}</p>
          </li>
        ))}
      </ul>
      <section className="mt-16 grid gap-10 border-t border-border pt-10 lg:grid-cols-2">
        <h2 className="font-[family-name:var(--font-fraunces)] text-[32px]">Write to us</h2>
        <ContactForm />
      </section>
      <section className="mt-16 border-t border-border pt-10">
        <h2 className="font-[family-name:var(--font-fraunces)] text-[32px]">Who we are</h2>
        <ul className="mt-6 grid gap-6 md:grid-cols-2">
          {team.map((person) => (
            <li key={person.role} className="border-t border-border pt-4">
              <p className="font-[family-name:var(--font-fraunces)] text-[22px]">{person.name}</p>
              <p className="mt-1 text-[16px] text-muted">{person.role}</p>
              <p className="mt-2 text-[14px] text-muted">Photo: [CONFIRM]</p>
            </li>
          ))}
        </ul>
      </section>
      <section className="mt-16 border-t border-border pt-10">
        <h2 className="font-[family-name:var(--font-fraunces)] text-[32px]">How we work</h2>
        <ol className="mt-6 grid gap-6 md:grid-cols-2">
          {howWeWork.map((step, index) => (
            <li key={step.title}>
              <h3 className="font-[family-name:var(--font-fraunces)] text-[22px]">{index + 1}. {step.title}</h3>
              <p className="mt-2 text-[16px] leading-7 text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="mt-16 border-t border-border pt-10">
        <h2 className="font-[family-name:var(--font-fraunces)] text-[32px]">Partners</h2>
        <ul className="mt-4 space-y-3 text-[16px] leading-7 text-muted">
          {logos.map((logo) => <li key={logo.name}>{logo.name}. {logo.note}</li>)}
        </ul>
        <p className="mt-3 text-[16px] text-muted">No certification logos are published. Add one only when the certificate is real. [CONFIRM]</p>
      </section>
      {reviews.length > 0 ? (
        <section className="mt-16 border-t border-border pt-10">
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
          <section key={video.url} className="mt-16">
            <JsonLd data={videoObjectSchema(video)} />
            <LiteYouTube id={id} title={video.title} />
          </section>
        );
      })}
      <section id="terms" className="mt-16 max-w-3xl border-t border-border pt-10">
        <h2 className="font-[family-name:var(--font-fraunces)] text-[28px]">Terms</h2>
        <p className="mt-3 text-[16px] leading-7 text-muted">A quote is valid for the dates written on it. Hardware follows the vendor warranty. Work outside the agreed window needs a written change. [CONFIRM] any legal wording with counsel before publishing.</p>
      </section>
    </main>
  );
}
