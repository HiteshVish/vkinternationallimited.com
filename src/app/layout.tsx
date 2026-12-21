import type { Metadata } from "next";
import { DM_Sans, Fraunces, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { PageFade } from "@/components/PageFade";
import { Analytics } from "@/components/Analytics";
import { JsonLd } from "@/components/JsonLd";
import { CursorTrail } from "@/components/CursorTrail";
import { organizationSchema, webSiteSchema } from "@/lib/schema";
import { isProduction, SITE_NAME, SITE_URL } from "@/lib/seo";
import { headers } from "next/headers";

const dm = DM_Sans({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-dm", display: "swap" });
const fraunces = Fraunces({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-fraunces", display: "swap" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], weight: ["500"], variable: "--font-jetbrains", display: "swap" });

const description =
  "Hong Kong IT hardware procurement, remote and onsite support, office relocations, and maintenance contracts.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "IT Solutions & IT Support in Hong Kong",
    template: "%s | VK International Limited",
  },
  description,
  applicationName: SITE_NAME,
  robots: isProduction ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: {
    type: "website",
    locale: "en_HK",
    siteName: SITE_NAME,
    title: "IT Solutions & IT Support in Hong Kong",
    description,
  },
  twitter: { card: "summary_large_image" },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    other: process.env.BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION } : undefined,
  },
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const lang = (await headers()).get("x-locale") === "zh-HK" ? "zh-HK" : "en-HK";
  return (
    <html lang={lang} className={`${dm.variable} ${fraunces.variable} ${jetbrains.variable} light`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');var root=document.documentElement;if(t==='dark'){root.classList.remove('light');root.classList.add('dark');}else{root.classList.remove('dark');root.classList.add('light');}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="antialiased bg-background text-text">
        <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent">{lang === "zh-HK" ? "跳至內容" : "Skip to content"}</a>
        <Providers>
          <Navbar locale={lang} />
          <PageFade>{children}</PageFade>
          <Footer locale={lang} />
          <FloatingWhatsApp />
          <CursorTrail />
          <Analytics />
          <JsonLd data={organizationSchema()} />
          <JsonLd data={webSiteSchema()} />
        </Providers>
      </body>
    </html>
  );
}
