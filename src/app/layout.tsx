import type { Metadata } from "next";
import { DM_Sans, Fraunces, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { PageFade } from "@/components/PageFade";

const dm = DM_Sans({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-dm" });
const fraunces = Fraunces({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-fraunces" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], weight: ["500"], variable: "--font-jetbrains" });

const description =
  "Hong Kong IT hardware procurement, remote and onsite support, office relocations, and maintenance contracts.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "VK International Limited",
    template: "%s · VK International Limited",
  },
  description,
  openGraph: {
    type: "website",
    siteName: "VK International Limited",
    title: "VK International Limited",
    description,
    images: [{ url: "/images/home/image_1.png", alt: "Hong Kong skyline at dusk" }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${dm.variable} ${fraunces.variable} ${jetbrains.variable} light`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');var root=document.documentElement;if(t==='dark'){root.classList.remove('light');root.classList.add('dark');}else{root.classList.remove('dark');root.classList.add('light');}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="antialiased bg-background text-text">
        <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent">Skip to content</a>
        <Providers>
          <Navbar />
          <PageFade>{children}</PageFade>
          <Footer />
          <FloatingWhatsApp />
        </Providers>
      </body>
    </html>
  );
}
