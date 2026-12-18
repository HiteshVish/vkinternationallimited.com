"use client";

import Link from "next/link";
import { useState } from "react";
import { CtaBand } from "@/components/CtaBand";
import { filters, projects } from "@/data/content";

export default function ProjectsPage() {
  const [filter, setFilter] = useState("All");
  const list = projects.filter((project) => filter === "All" || project.category === filter);
  return (
    <main className="mx-auto max-w-[1200px] px-5 py-14 lg:px-8">
      <h1 className="max-w-3xl font-[family-name:var(--font-fraunces)] text-[44px] leading-[1.05] lg:text-[64px]">Jobs we can talk about.</h1>
      <p className="mt-5 max-w-xl text-[18px] leading-7 text-muted">Names, districts, and counts marked [CONFIRM] are from an earlier draft. Do not publish them until they are checked.</p>
      <div className="mt-8 flex flex-wrap gap-4" role="group" aria-label="Filter projects">
        {filters.map((filterName) => (
          <button key={filterName} type="button" aria-pressed={filter === filterName} onClick={() => setFilter(filterName)} className={`text-[15px] ${filter === filterName ? "text-text underline underline-offset-4" : "text-muted"}`}>{filterName}</button>
        ))}
      </div>
      <ul className="mt-6 divide-y divide-border border-y border-border">
        {list.map((project) => (
          <li key={project.slug}>
            <Link href={`/projects/${project.slug}`} className="grid gap-2 py-6 lg:grid-cols-12">
              <span className="font-[family-name:var(--font-jetbrains)] text-[12px] uppercase tracking-[0.08em] text-muted lg:col-span-3">{project.category}</span>
              <span className="font-[family-name:var(--font-fraunces)] text-[24px] lg:col-span-5">{project.title}</span>
              <span className="text-[15px] text-muted lg:col-span-4">{project.body}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-16"><CtaBand title="Have a similar job?" /></div>
    </main>
  );
}
