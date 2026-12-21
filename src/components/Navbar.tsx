"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Menu, Moon, Sun, X } from "lucide-react";
import { contact, nav } from "@/data/site";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { localizedPath, type SiteLocale } from "@/lib/i18n";

const chineseNav: Record<string, string> = {
  Services: "服務",
  Procurement: "採購",
  Projects: "項目",
  Partners: "合作夥伴",
  "About Us": "關於我們",
  Contact: "聯絡我們",
};

export function Navbar({ locale }: { locale: SiteLocale }) {
  const path = usePathname();
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const dark = mounted && theme === "dark";
  const zh = locale === "zh-HK";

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
        <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-3 px-3 py-2.5 sm:gap-6 sm:px-6 sm:py-3.5 lg:px-10">
          <Link href="/" className="flex min-w-0 shrink items-center gap-2 sm:gap-3">
            <Image src="/images/logo.png" alt="" width={48} height={48} className="logo-badge h-9 w-9 shrink-0 rounded-full object-cover sm:h-11 sm:w-11" />
            <span className="font-[family-name:var(--font-fraunces)] text-[14px] font-medium leading-tight tracking-[-0.02em] text-text sm:whitespace-nowrap sm:text-[18px] sm:leading-none">
              VK International<span className="hidden sm:inline"> Limited</span>
            </span>
          </Link>
          <nav className="hidden items-center gap-6 xl:flex" aria-label="Primary">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={localizedPath(item.href, locale)}
                className={`link-underline whitespace-nowrap text-[15px] font-medium transition-colors ${path === localizedPath(item.href, locale) ? "text-accent" : "text-muted hover:text-text"}`}
              >
                {zh ? chineseNav[item.label] : item.label}
              </Link>
            ))}
          </nav>
          <div className="hidden items-center gap-3 xl:flex">
            <LanguageSwitch />
            <button type="button" onClick={() => setTheme(dark ? "light" : "dark")} className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] border border-border bg-background text-text transition-colors hover:border-separator" aria-label={mounted ? (dark ? (zh ? "切換至淺色模式" : "Switch to light theme") : (zh ? "切換至深色模式" : "Switch to dark theme")) : (zh ? "切換主題" : "Toggle theme")}>
              {dark ? <Sun className="h-4 w-4" strokeWidth={1.6} aria-hidden /> : <Moon className="h-4 w-4" strokeWidth={1.6} aria-hidden />}
            </button>
            <a href={contact.phoneHref} className="link-underline hidden whitespace-nowrap text-[14px] font-medium text-muted hover:text-text 2xl:inline">{contact.phone}</a>
            <Link href={localizedPath("/contact", locale)} className="hidden whitespace-nowrap rounded-[8px] bg-accent px-4 py-2 text-[14px] font-medium text-on-accent shadow-[0_6px_16px_-6px_rgba(30,78,156,0.45)] transition-opacity hover:opacity-90 xl:inline-flex">{zh ? "預約上門視察" : "Request Site Visit"}</Link>
          </div>
          <button
            type="button"
            aria-label={zh ? "開啟選單" : "Open menu"}
            aria-controls="mobile-menu"
            aria-expanded={open}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] border border-border bg-background text-text transition-colors hover:border-separator xl:hidden"
            onClick={() => setOpen(true)}
          >
            <Menu className="h-5 w-5" strokeWidth={1.7} aria-hidden />
          </button>
        </div>
      </header>
      {open ? (
        <div id="mobile-menu" className="fixed inset-0 z-50 flex flex-col bg-background px-5 py-5 xl:hidden">
          <div className="flex items-center justify-between">
            <Link href={localizedPath("/", locale)} onClick={() => setOpen(false)} className="flex items-center gap-3">
              <Image src="/images/logo.png" alt="" width={40} height={40} className="logo-badge h-10 w-10 rounded-full object-cover" />
              <span className="font-[family-name:var(--font-fraunces)] text-[18px] font-medium text-text">{zh ? "選單" : "Menu"}</span>
            </Link>
            <button type="button" aria-label={zh ? "關閉選單" : "Close menu"} className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] border border-border text-text" onClick={() => setOpen(false)}>
              <X className="h-5 w-5" strokeWidth={1.7} aria-hidden />
            </button>
          </div>
          <div className="mt-6 flex items-center gap-3 border-y border-border py-3">
            <LanguageSwitch className="inline-flex min-h-10 items-center rounded-[8px] border border-border px-3 text-text" />
            <button type="button" onClick={() => setTheme(dark ? "light" : "dark")} className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] border border-border bg-background text-text" aria-label={mounted ? (dark ? (zh ? "切換至淺色模式" : "Switch to light theme") : (zh ? "切換至深色模式" : "Switch to dark theme")) : (zh ? "切換主題" : "Toggle theme")}>
              {dark ? <Sun className="h-4 w-4" strokeWidth={1.6} aria-hidden /> : <Moon className="h-4 w-4" strokeWidth={1.6} aria-hidden />}
            </button>
          </div>
          <nav className="mt-8 flex flex-col" aria-label={zh ? "主要導覽" : "Mobile"}>
            {nav.map((item) => (
              <Link key={item.href} href={localizedPath(item.href, locale)} onClick={() => setOpen(false)} className="border-b border-border py-4 font-[family-name:var(--font-fraunces)] text-[28px] leading-none text-text">{zh ? chineseNav[item.label] : item.label}</Link>
            ))}
          </nav>
          <a href={contact.phoneHref} className="mt-6 text-text">{contact.phone}</a>
          <Link href={localizedPath("/contact", locale)} onClick={() => setOpen(false)} className="mt-6 inline-flex w-fit rounded-[6px] bg-accent px-4 py-2.5 text-on-accent">{zh ? "預約上門視察" : "Request Site Visit"}</Link>
        </div>
      ) : null}
    </>
  );
}
