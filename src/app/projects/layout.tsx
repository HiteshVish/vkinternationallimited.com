import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
  description: "Office relocations, IT setups and hardware rollouts delivered on time.",
  openGraph: { title: "Projects", description: "Work we're proud of." },
};

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
