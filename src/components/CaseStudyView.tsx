"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { projects } from "@/data/content";
import { Button } from "@/components/Button";

export function CaseStudyView({ slug }: { slug: string }) {
  const project = projects.find((item) => item.slug === slug);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  if (!project) return null;

  return (
    <main className="mx-auto max-w-[1200px] px-5 py-14 lg:px-8">
      <p className="font-[family-name:var(--font-jetbrains)] text-[12px] uppercase tracking-[0.08em] text-muted">{project.category}</p>
      <h1 className="mt-3 max-w-4xl font-[family-name:var(--font-fraunces)] text-[42px] leading-[1.05] lg:text-[60px]">{project.title}</h1>
      <p className="mt-5 max-w-2xl text-[18px] leading-7 text-muted">{project.body} Figures from the draft are marked [CONFIRM].</p>
      <div className="mt-10 grid gap-4 lg:grid-cols-12">
        <div className="lg:col-span-8">
          {/* TODO: Replace with a real before photo from this job. */}
          <Image src={project.image} alt={`Placeholder photo for ${project.title}`} width={1200} height={720} className="h-[420px] w-full object-cover" />
        </div>
        <div className="lg:col-span-4 lg:pt-16">
          {/* TODO: Replace with a real detail photo from this job. */}
          <Image src="/images/home/image_5.png" alt="Placeholder detail photograph" width={600} height={800} className="h-[280px] w-full object-cover" />
          <button type="button" className="link-underline mt-4 text-[15px] text-accent" onClick={() => setOpen(true)}>View larger</button>
        </div>
      </div>
      <section className="mt-14 grid gap-6 border-t border-border pt-8 lg:grid-cols-12">
        <h2 className="font-[family-name:var(--font-fraunces)] text-[28px] lg:col-span-5">If you are planning a move</h2>
        <div className="lg:col-span-6 lg:col-start-7">
          <p className="text-[16px] leading-7 text-muted">Tell us the floor, the number of desks, and the weekend you have. We will say what can be done in that window.</p>
          <div className="mt-6"><Button href="/contact">Book a site visit</Button></div>
          <p className="mt-4 text-[16px]"><Link className="link-underline text-accent" href="/services/office-it-relocation">Office IT relocation</Link> · <Link className="link-underline text-accent" href="/blog">Guides</Link></p>
        </div>
      </section>
      {open ? (
        <div role="dialog" aria-modal="true" aria-label="Photograph" className="fixed inset-0 z-50 flex items-center justify-center bg-background px-6" onClick={() => setOpen(false)}>
          <button type="button" className="absolute right-6 top-6 text-[15px]" onClick={() => setOpen(false)}>Close</button>
          <Image src={project.image} alt="" width={1200} height={800} className="max-h-[80vh] w-auto object-contain" />
        </div>
      ) : null}
    </main>
  );
}
