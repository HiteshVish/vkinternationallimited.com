import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects } from "@/data/content";
import { CaseStudyView } from "@/components/CaseStudyView";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return { title: "Project" };
  return {
    title: project.title,
    description: project.body,
    openGraph: { title: project.title, description: project.body, images: [{ url: project.image, alt: project.title }] },
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!projects.some((project) => project.slug === slug)) notFound();
  return <CaseStudyView slug={slug} />;
}
