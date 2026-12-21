import type { Metadata } from "next";
import { AreaPage } from "@/components/AreaPage";
import { pageMeta } from "@/lib/seo";

const title = "MSP Professionals, India Associate";
const description = "MSP Professionals in Kishtwar, Jammu and Kashmir, is the India associate of VK International Limited for remote IT support. Phone +91 8716917956.";

export const metadata: Metadata = pageMeta({ title, description, path: "/india-it-support" });

export default function Page() {
  return (
    <AreaPage
      path="/india-it-support"
      crumb="India associate"
      eyebrow="India"
      title="Remote IT support with MSP Professionals in India"
      lede="MSP Professionals, in Kishtwar, Jammu and Kashmir, is the associate of VK International Limited. They take remote IT work. The company office remains in Tuen Mun, Hong Kong."
      sections={[
        { heading: "Who they are", body: "MSP Professionals can be reached on +91 8716917956. They are not a second Hong Kong office. Onsite visits in Hong Kong are still arranged from Kin Wing Commercial Building, Tuen Mun." },
        { heading: "What they do", body: "Remote infrastructure and helpdesk work that does not need someone in the Hong Kong office. The Hong Kong number for clients is still +852 5428 3764." },
        { heading: "Language", body: "This page is English for readers in Hong Kong and India. A separate zh-HK or Hindi page is not published." },
      ]}
    />
  );
}
