"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { filters, projects } from "@/data/content";

export default function ProjectsPage() {
  const [filter, setFilter] = useState("All");
  const list = projects.filter((project) => filter === "All" || project.category === filter);

  return (
    <main className="overflow-hidden">
      <section className="relative border-b border-border bg-surface-1">
        <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-40 h-[28rem] w-[28rem] rounded-full bg-accent/10 blur-3xl" />
        <div className="relative mx-auto grid max-w-[1200px] items-center gap-12 px-5 pb-14 pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:pb-20 lg:pt-20">
          <div>
            <p className="font-[family-name:var(--font-jetbrains)] text-[11px] uppercase tracking-[0.18em] text-mark">
              Selected work <span className="text-muted">· Hong Kong</span>
            </p>
            <h1 className="mt-5 max-w-3xl font-[family-name:var(--font-fraunces)] text-[clamp(2.7rem,6.2vw,5.5rem)] leading-[0.98] tracking-[-0.035em] text-text">
              IT projects,
              <br />
              <span className="text-accent">built around work.</span>
            </h1>
            <p className="mt-6 max-w-xl text-[16px] leading-7 text-muted md:text-[18px]">
              Office moves, hardware rollouts, and dependable support—planned around the people who need their workplace running.
            </p>

            <dl className="mt-9 grid max-w-xl grid-cols-3 border-y border-border py-5">
              <div className="pr-3">
                <dd className="font-[family-name:var(--font-fraunces)] text-3xl text-text">{projects.length.toString().padStart(2, "0")}</dd>
                <dt className="mt-1 text-xs leading-5 text-muted sm:text-sm">Project stories</dt>
              </div>
              <div className="border-l border-border px-4">
                <dd className="font-[family-name:var(--font-fraunces)] text-3xl text-text">{filters.length - 1}</dd>
                <dt className="mt-1 text-xs leading-5 text-muted sm:text-sm">Work categories</dt>
              </div>
              <div className="border-l border-border pl-4">
                <dd className="font-[family-name:var(--font-fraunces)] text-3xl text-text">HK</dd>
                <dt className="mt-1 text-xs leading-5 text-muted sm:text-sm">Based in Hong Kong</dt>
              </div>
            </dl>
          </div>

          <div className="relative mx-auto w-full max-w-[560px] lg:ml-auto">
            <div className="absolute -left-4 -top-4 z-10 rounded-[var(--radius-md)] border border-border bg-background px-4 py-3 shadow-[var(--card-shadow)] sm:-left-6 sm:-top-5">
              <p className="font-[family-name:var(--font-jetbrains)] text-[10px] uppercase tracking-[0.14em] text-muted">Project journal</p>
              <p className="mt-1 text-sm font-medium text-text">Plan · Deploy · Support</p>
            </div>
            <div className="relative aspect-[1.16/1] overflow-hidden rounded-[var(--radius-xl)] border border-border bg-surface-2 p-2 shadow-[var(--card-shadow)] sm:p-3">
              <div className="relative h-full overflow-hidden rounded-[var(--radius-md)]">
                <Image
                  src="/images/case-study/image_1.jpg"
                  alt="Network rack and structured cabling in a server room"
                  fill
                  priority
                  unoptimized
                  sizes="(max-width: 1024px) 100vw, 46vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#10192b]/75 via-[#10192b]/5 to-[#10192b]/10" />
                <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 sm:inset-x-7 sm:bottom-7">
                  <div>
                    <p className="font-[family-name:var(--font-jetbrains)] text-[10px] uppercase tracking-[0.16em] text-white/75">On the ground</p>
                    <p className="mt-2 font-[family-name:var(--font-fraunces)] text-2xl text-white sm:text-3xl">Infrastructure that works.</p>
                  </div>
                  <span className="shrink-0 rounded-full border border-white/35 bg-white/10 px-3 py-1.5 text-xs text-white backdrop-blur-sm">HONG KONG</span>
                </div>
              </div>
            </div>
            <div aria-hidden="true" className="absolute -bottom-4 -right-3 -z-10 h-24 w-24 rounded-full border border-separator/60 sm:-bottom-6 sm:-right-6 sm:h-32 sm:w-32" />
          </div>
        </div>
      </section>

      <div className="border-b border-border bg-surface-2/70">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-x-7 gap-y-3 px-5 py-4 lg:px-8">
          <span className="font-[family-name:var(--font-jetbrains)] text-[10px] uppercase tracking-[0.15em] text-muted">What we deliver</span>
          {["Office moves", "Hardware rollouts", "Network setup", "Ongoing support"].map((item) => (
            <span key={item} className="flex items-center gap-7 text-sm text-text">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-mark" />
              {item}
            </span>
          ))}
        </div>
      </div>

      <section id="project-list" aria-labelledby="project-list-title" className="mx-auto max-w-[1200px] px-5 py-16 lg:px-8 lg:py-24">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-[family-name:var(--font-jetbrains)] text-[11px] uppercase tracking-[0.16em] text-mark">From the field</p>
            <h2 id="project-list-title" className="mt-3 font-[family-name:var(--font-fraunces)] text-4xl leading-tight text-text sm:text-5xl">
              The work behind a better workday.
            </h2>
            <p className="mt-4 max-w-xl text-[16px] leading-7 text-muted">
              Browse a selection of office IT projects, from first setup to ongoing support.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
            {filters.map((filterName) => {
              const count = filterName === "All" ? projects.length : projects.filter((project) => project.category === filterName).length;
              const selected = filter === filterName;
              return (
                <button
                  key={filterName}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setFilter(filterName)}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                    selected
                      ? "border-text bg-text text-background"
                      : "border-border bg-surface-1 text-muted hover:border-accent hover:text-text"
                  }`}
                >
                  {filterName}
                  <span className={`font-[family-name:var(--font-jetbrains)] text-[10px] ${selected ? "text-background/75" : "text-muted"}`}>
                    {count.toString().padStart(2, "0")}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <p className="sr-only" aria-live="polite">
          Showing {list.length} {list.length === 1 ? "project" : "projects"}.
        </p>

        <div className="mt-9 grid gap-5 md:grid-cols-2">
          {list.map((project) => {
            const projectNumber = projects.findIndex((item) => item.slug === project.slug) + 1;
            return (
              <article key={project.slug} className="group overflow-hidden rounded-[var(--radius-xl)] border border-border bg-surface-1 shadow-[var(--card-shadow)] transition duration-300 hover:-translate-y-1 hover:border-separator-strong">
                <Link href={`/projects/${project.slug}`} className="block h-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
                  <div className="relative aspect-[1.72/1] overflow-hidden bg-surface-2">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#10192b]/65 via-transparent to-[#10192b]/10" />
                    <span className="absolute left-5 top-5 rounded-full border border-white/35 bg-[#10192b]/35 px-3 py-1.5 text-xs text-white backdrop-blur-sm">
                      {project.category}
                    </span>
                    <span className="absolute bottom-5 right-5 font-[family-name:var(--font-jetbrains)] text-xs tracking-[0.12em] text-white/80">
                      {projectNumber.toString().padStart(2, "0")} / {projects.length.toString().padStart(2, "0")}
                    </span>
                  </div>
                  <div className="p-5 sm:p-7">
                    <div className="flex items-start justify-between gap-5">
                      <div>
                        <p className="font-[family-name:var(--font-jetbrains)] text-[10px] uppercase tracking-[0.14em] text-muted">VK International · Project</p>
                        <h3 className="mt-2 font-[family-name:var(--font-fraunces)] text-[26px] leading-tight text-text sm:text-[30px]">{project.title}</h3>
                      </div>
                      <span aria-hidden="true" className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border text-accent transition group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent">
                        ↗
                      </span>
                    </div>
                    <p className="mt-3 max-w-xl text-sm leading-6 text-muted sm:text-[15px]">{project.body}</p>
                    <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                      <span className="text-sm font-medium text-accent">Explore project</span>
                      <span className="font-[family-name:var(--font-jetbrains)] text-[10px] uppercase tracking-[0.12em] text-muted">View case study</span>
                    </div>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-5 pb-16 lg:px-8 lg:pb-24">
        <div className="relative overflow-hidden rounded-[var(--radius-xl)] bg-accent px-6 py-10 text-on-accent sm:px-10 sm:py-12 lg:px-14 lg:py-14">
          <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-24 h-72 w-72 rounded-full border border-on-accent/15" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-2 -top-14 h-52 w-52 rounded-full border border-on-accent/15" />
          <div className="relative grid items-end gap-8 lg:grid-cols-[1fr_auto]">
            <div className="max-w-2xl">
              <p className="font-[family-name:var(--font-jetbrains)] text-[10px] uppercase tracking-[0.16em] text-on-accent/75">Your next project</p>
              <h2 className="mt-3 font-[family-name:var(--font-fraunces)] text-3xl leading-tight sm:text-4xl lg:text-5xl">Let’s make your workplace work better.</h2>
              <p className="mt-4 max-w-xl text-sm leading-6 text-on-accent/80 sm:text-base sm:leading-7">
                Tell us what you need to move, set up, or support. We’ll help shape a practical next step.
              </p>
            </div>
            <Link href="/contact" className="inline-flex w-fit items-center gap-3 rounded-full bg-on-accent px-6 py-3.5 text-sm font-medium text-accent transition hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-on-accent">
              Talk to our team <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
