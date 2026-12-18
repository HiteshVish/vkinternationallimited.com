"use client";

import Script from "next/script";
import { useEffect } from "react";

export function Analytics() {
  const id = process.env.NEXT_PUBLIC_GA_ID;
  const clarity = process.env.NEXT_PUBLIC_CLARITY_ID;
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const link = (event.target as HTMLElement | null)?.closest("a");
      if (!link || typeof window.gtag !== "function") return;
      const href = link.getAttribute("href") ?? "";
      if (href.startsWith("tel:")) window.gtag("event", "phone_click", { link_url: href });
      if (href.includes("wa.me")) window.gtag("event", "whatsapp_click", { link_url: href });
      try {
        const url = new URL(href, window.location.href);
        if (url.host && url.host !== window.location.host && !url.host.includes("wa.me")) {
          window.gtag("event", "outbound_click", { link_url: url.href });
        }
      } catch {
        /* ignore relative or invalid hrefs */
      }
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  if (!id && !clarity) return null;
  return (
    <>
      {id ? <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" /> : null}
      {id ? <Script id="ga4" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${id}');`}</Script> : null}
      {clarity ? <Script id="clarity" strategy="afterInteractive">{`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window, document, "clarity", "script", "${clarity}");`}</Script> : null}
    </>
  );
}

declare global {
  interface Window {
    gtag?: (command: string, eventName: string, params?: Record<string, string>) => void;
  }
}
