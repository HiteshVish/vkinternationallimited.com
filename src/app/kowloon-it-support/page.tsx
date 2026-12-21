import type { Metadata } from "next";
import { AreaPage } from "@/components/AreaPage";
import { pageMeta } from "@/lib/seo";

const title = "Onsite IT Support in Kowloon";
const description = "Onsite and remote IT support for Kowloon offices, coordinated by VK International Limited from Tuen Mun. Phone +852 5428 3764.";

export const metadata: Metadata = pageMeta({ title, description, path: "/kowloon-it-support" });

export default function Page() {
  return (
    <AreaPage
      path="/kowloon-it-support"
      crumb="Kowloon"
      eyebrow="Kowloon"
      title="Onsite and remote IT support in Kowloon"
      lede="VK International Limited is based at Kin Wing Commercial Building, Tuen Mun, Hong Kong. From there the team arranges onsite visits in Kowloon and remote support for desks that do not need a visit."
      sections={[
        { heading: "Onsite in Kowloon", body: "A technician comes from the Tuen Mun desk when a ticket needs someone in the office: a failed machine, a cabling job, or a small move." },
        { heading: "Remote when a visit is not needed", body: "Password, software, and some server checks can be done remotely, including with MSP Professionals in Kishtwar, India, +91 8716917956. The Hong Kong desk still owns the job." },
        { heading: "Hardware", body: "Laptops, desktops, and network gear can be quoted and delivered with the support visit. See the procurement page for the catalog." },
      ]}
    />
  );
}
