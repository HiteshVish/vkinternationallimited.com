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
  const dark = theme === "dark";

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
      <header className="border-b border-border bg-background">
        <div className="h-0.5 bg-mark" aria-hidden />
        <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-6 px-6 py-4 lg:px-10">
          <Link href="/" className="flex min-w-0 shrink items-center gap-3">
            <Image src="/images/logo.png" alt="" width={56} height={56} className="h-12 w-12 shrink-0 rounded-full object-cover" />
            <span className="font-[family-name:var(--font-fraunces)] text-[15px] font-medium leading-none tracking-[-0.02em] text-text sm:text-[18px]">VK International Limited</span>
          </Link>
          <nav className="hidden items-center gap-5 xl:flex" aria-label="Primary">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className={`link-underline text-[15px] ${path === item.href ? "text-text" : "text-muted"}`}>{item.label}</Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <LanguageSwitch />
            <button type="button" onClick={() => setTheme(dark ? "light" : "dark")} className="inline-flex h-9 w-9 items-center justify-center rounded-[6px] border border-border text-text" aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}>
              {dark ? <Sun className="h-4 w-4" strokeWidth={1.5} aria-hidden /> : <Moon className="h-4 w-4" strokeWidth={1.5} aria-hidden />}
            </button>
            <a href={contact.phoneHref} className="hidden whitespace-nowrap text-[14px] text-muted lg:inline">{contact.phone}</a>
            <Link href="/contact" className="hidden rounded-[6px] bg-text px-4 py-2 text-[14px] text-background xl:inline-flex">Request Site Visit</Link>
            <button type="button" aria-label="Open menu" className="text-[14px] xl:hidden" onClick={() => setOpen(true)}>Menu</button>
          </div>
        </div>
      </header>
      {open ? (
        <div className="fixed inset-0 z-50 flex flex-col bg-background px-6 py-5 xl:hidden">
          <div className="flex items-center justify-between">
            <Image src="/images/logo.png" alt="" width={40} height={40} className="h-10 w-10 rounded-full object-cover" />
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
