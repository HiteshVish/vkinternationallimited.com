import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

const title = "Privacy policy";
const description = "How VK International Limited in Tsim Sha Tsui handles the name, email, and message you send on this website.";

export const metadata: Metadata = pageMeta({ title, description, path: "/privacy" });

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-[760px] px-5 py-14 lg:px-8">
      <JsonLd data={webPageSchema("/privacy", title, description)} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Privacy", path: "/privacy" }])} />
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Privacy", path: "/privacy" }]} />
      <h1 className="mt-3 font-[family-name:var(--font-fraunces)] text-[42px] leading-[1.1]">Privacy</h1>
      <p className="mt-5 text-[16px] leading-7 text-muted">VK International Limited, Unit 308, 3/F, Chevalier House, 45-51 Chatham Road South, Tsim Sha Tsui, Kowloon, Hong Kong, receives what you type into the contact form: your name, email address, and message. We use that to reply. [CONFIRM] the retention period and any processor with counsel before you rely on this page.</p>
      <h2 className="mt-8 font-[family-name:var(--font-fraunces)] text-[28px]">What the form stores</h2>
      <p className="mt-3 text-[16px] leading-7 text-muted">The form checks the message and returns a success or an error. Sending the message onward by email is not connected yet. Do not send passwords or payment card numbers in the form.</p>
      <h2 className="mt-8 font-[family-name:var(--font-fraunces)] text-[28px]">Analytics</h2>
      <p className="mt-3 text-[16px] leading-7 text-muted">Google Analytics and Microsoft Clarity load only when their environment variables are set on the server. If they are empty, those scripts are not added. A cookie banner is not shown. [CONFIRM] whether Hong Kong PDPO review requires one before the IDs are filled in.</p>
      <h2 className="mt-8 font-[family-name:var(--font-fraunces)] text-[28px]">Contact</h2>
      <p className="mt-3 text-[16px] leading-7 text-muted">Privacy questions go to support@vkinternationallimited.com or +852 5428 3764.</p>
    </main>
  );
}
