"use client";

import Script from "next/script";
import { useEffect } from "react";

export function Analytics() {
  const id = process.env.NEXT_PUBLIC_GA_ID;
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const link = (event.target as HTMLElement | null)?.closest("a");
      if (!link || typeof window.gtag !== "function") return;
      const href = link.getAttribute("href") ?? "";
      if (href.startsWith("tel:")) window.gtag("event", "phone_click", { link_url: href });
      if (href.includes("wa.me")) window.gtag("event", "whatsapp_click", { link_url: href });
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  if (!id) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
      <Script id="ga4" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${id}');`}</Script>
    </>
  );
}

declare global {
  interface Window {
    gtag?: (command: string, eventName: string, params?: Record<string, string>) => void;
  }
}
