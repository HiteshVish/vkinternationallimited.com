"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { contact, nav } from "@/data/site";
import { LanguageSwitch } from "@/components/LanguageSwitch";

export function Navbar() {
  const path = usePathname();
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const dark = mounted && theme === "dark";

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-border bg-surface-1/90 shadow-[0_6px_24px_-16px_rgba(92,62,138,0.28)] backdrop-blur-md">
        <div className="section-sep" aria-hidden />
        <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-6 px-6 py-3.5 lg:px-10">
          <Link href="/" className="flex min-w-0 shrink items-center gap-3">
            <Image src="/images/logo.png" alt="" width={48} height={48} className="logo-badge h-11 w-11 shrink-0 rounded-full object-cover" />
            <span className="font-[family-name:var(--font-fraunces)] text-[16px] font-medium leading-none tracking-[-0.02em] text-text sm:text-[18px]">VK International Limited</span>
          </Link>
          <nav className="hidden items-center gap-6 xl:flex" aria-label="Primary">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`link-underline text-[15px] font-medium transition-colors ${path === item.href ? "text-accent" : "text-muted hover:text-text"}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <LanguageSwitch />
            <button type="button" onClick={() => setTheme(dark ? "light" : "dark")} className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] border border-border bg-background text-text transition-colors hover:border-separator" aria-label={mounted ? (dark ? "Switch to light theme" : "Switch to dark theme") : "Toggle theme"}>
              {dark ? <Sun className="h-4 w-4" strokeWidth={1.6} aria-hidden /> : <Moon className="h-4 w-4" strokeWidth={1.6} aria-hidden />}
            </button>
            <a href={contact.phoneHref} className="link-underline hidden whitespace-nowrap text-[14px] font-medium text-muted hover:text-text lg:inline">{contact.phone}</a>
            <Link href="/contact" className="hidden rounded-[8px] bg-accent px-4 py-2 text-[14px] font-medium text-on-accent shadow-[0_6px_16px_-6px_rgba(30,78,156,0.45)] transition-opacity hover:opacity-90 xl:inline-flex">Request Site Visit</Link>
            <button type="button" aria-label="Open menu" className="text-[14px] font-medium text-text xl:hidden" onClick={() => setOpen(true)}>Menu</button>
          </div>
        </div>
      </header>
      {open ? (
        <div className="fixed inset-0 z-50 flex flex-col bg-background px-6 py-5 xl:hidden">
          <div className="flex items-center justify-between">
            <Image src="/images/logo.png" alt="" width={40} height={40} className="logo-badge h-10 w-10 rounded-full object-cover" />
            <button type="button" aria-label="Close menu" onClick={() => setOpen(false)}>Close</button>
          </div>
          <nav className="mt-8 flex flex-col" aria-label="Mobile">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="border-b border-border py-4 font-[family-name:var(--font-fraunces)] text-[28px] leading-none text-text">{item.label}</Link>
            ))}
          </nav>
          <a href={contact.phoneHref} className="mt-6 text-text">{contact.phone}</a>
          <Link href="/contact" onClick={() => setOpen(false)} className="mt-6 inline-flex w-fit rounded-[6px] bg-accent px-4 py-2.5 text-on-accent">Request Site Visit</Link>
        </div>
      ) : null}
    </>
  );
}
