"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function LanguageSwitch() {
  const path = usePathname() || "/";
  const zh = path.startsWith("/zh-hk");
  const enPath = path.replace(/^\/zh-hk/, "") || "/";
  const zhPath = enPath === "/" ? "/zh-hk" : `/zh-hk${enPath}`;
  return (
    <Link href={zh ? enPath : zhPath} className="text-[13px] text-muted" hrefLang={zh ? "en-HK" : "zh-HK"}>
      {zh ? "EN" : "中文"}
    </Link>
  );
}
