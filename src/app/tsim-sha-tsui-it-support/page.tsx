import type { Metadata } from "next";
import { AreaPage } from "@/components/AreaPage";
import { pageMeta } from "@/lib/seo";

const title = "IT Support in Tsim Sha Tsui";
const description = "VK International Limited supports offices in Tsim Sha Tsui from Unit 212, 2/F, Kin Wing Commercial Building, 24-30 Kin Wing Street, Tuen Mun, Hong Kong. Call +852 5428 3764.";

export const metadata: Metadata = pageMeta({ title, description, path: "/tsim-sha-tsui-it-support" });

export default function Page() {
  return (
    <AreaPage
      path="/tsim-sha-tsui-it-support"
      crumb="Tsim Sha Tsui"
      eyebrow="Tsim Sha Tsui"
      title="IT support for Tsim Sha Tsui offices"
      lede="Our office is at Unit 212, 2/F, Kin Wing Commercial Building, 24-30 Kin Wing Street, Tuen Mun, Hong Kong. From there we support offices in Tsim Sha Tsui for hardware, IT support, and office moves."
      sections={[
        { heading: "Why the address matters", body: "Jobs are quoted and coordinated from this office. You can call the same number, +852 5428 3764, or email support@vkinternationallimited.com." },
        { heading: "Work in the neighbourhood", body: "For offices in Tsim Sha Tsui we can visit the building as well as work remotely. The visit window is agreed on the phone. It is not a published same-day promise." },
        { heading: "What we do not publish yet", body: "Map coordinates, opening hours, and a Google Business Profile link are [CONFIRM]." },
      ]}
    />
  );
}
