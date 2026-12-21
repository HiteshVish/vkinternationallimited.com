"use client";

import { usePathname } from "next/navigation";
import { localizedPath, type SiteLocale } from "@/lib/i18n";

export function LanguageSwitch({ className = "text-[13px] text-muted" }: { className?: string }) {
  const path = usePathname() || "/";
  const locale: SiteLocale = path.startsWith("/zh-hk") ? "zh-HK" : "en-HK";
  const zh = locale === "zh-HK";
  const targetLocale: SiteLocale = zh ? "en-HK" : "zh-HK";
  return (
    <a
      href={localizedPath(path, targetLocale)}
      className={className}
      hrefLang={targetLocale}
      aria-label={zh ? "Switch language to English" : "切換至繁體中文"}
    >
      {zh ? "English" : "繁體中文"}
    </a>
  );
}
