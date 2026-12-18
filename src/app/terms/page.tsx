import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

const title = "Terms of use";
const description = "How to read quotes and pages from VK International Limited, Tsim Sha Tsui. Legal wording is not final until counsel confirms it.";

export const metadata: Metadata = pageMeta({ title, description, path: "/terms" });

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-[760px] px-5 py-14 lg:px-8">
      <JsonLd data={webPageSchema("/terms", title, description)} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Terms", path: "/terms" }])} />
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Terms", path: "/terms" }]} />
      <h1 className="mt-3 font-[family-name:var(--font-fraunces)] text-[42px] leading-[1.1]">Terms</h1>
      <p className="mt-5 text-[16px] leading-7 text-muted">Pages on this site describe services. A job starts when you accept a written quote from VK International Limited. [CONFIRM] this wording with counsel before you treat it as a contract.</p>
      <h2 className="mt-8 font-[family-name:var(--font-fraunces)] text-[28px]">Quotes</h2>
      <p className="mt-3 text-[16px] leading-7 text-muted">A quote is valid for the dates written on it. Work outside that quote needs a written change. Hardware follows the warranty named on the quote, which is the vendor warranty.</p>
      <h2 className="mt-8 font-[family-name:var(--font-fraunces)] text-[28px]">What this site is not</h2>
      <p className="mt-3 text-[16px] leading-7 text-muted">Guides are explanations, not offers. Prices, response times, and opening hours are not stated here unless a quote or a later confirmed page says so. Project stories marked [CONFIRM] are drafts.</p>
    </main>
  );
}
