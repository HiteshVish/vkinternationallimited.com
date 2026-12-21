import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "IT Projects and Office Moves in Hong Kong",
  description: "Office IT relocations, hardware rollouts, and support jobs by VK International Limited in Tuen Mun, Hong Kong. Unconfirmed client names are marked.",
  path: "/projects",
});

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
