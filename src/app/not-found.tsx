import type { Metadata } from "next";
import { Button } from "@/components/Button";

export const metadata: Metadata = {
  title: "Page not found",
  description: "That address is not on the VK International Limited site.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[50vh] max-w-[1200px] flex-col justify-center px-5 py-24 lg:px-8">
      <p className="font-[family-name:var(--font-jetbrains)] text-[12px] uppercase tracking-[0.08em] text-muted">404</p>
      <h1 className="mt-3 max-w-xl font-[family-name:var(--font-fraunces)] text-[40px] leading-[1.05] lg:text-[56px]">This page is not here.</h1>
      <p className="mt-4 max-w-md text-[16px] leading-7 text-muted">The link may be old. Go back to the homepage or call the desk.</p>
      <div className="mt-8"><Button href="/">Back home</Button></div>
    </main>
  );
}
