import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects } from "@/data/content";
import { CaseStudyView } from "@/components/CaseStudyView";
import { pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return { title: "Project", robots: { index: false, follow: false } };
  return pageMeta({ title: project.title, description: project.body, path: `/projects/${project.slug}` });
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!projects.some((project) => project.slug === slug)) notFound();
  return <CaseStudyView slug={slug} />;
}
