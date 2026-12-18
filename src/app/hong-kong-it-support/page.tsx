import type { Metadata } from "next";
import { AreaPage } from "@/components/AreaPage";
import { pageMeta } from "@/lib/seo";

const title = "IT Support across Hong Kong";
const description = "Remote and onsite IT support, hardware, and office moves from VK International Limited in Tsim Sha Tsui for offices across Hong Kong.";

export const metadata: Metadata = pageMeta({ title, description, path: "/hong-kong-it-support" });

export default function Page() {
  return (
    <AreaPage
      path="/hong-kong-it-support"
      crumb="Hong Kong IT support"
      eyebrow="Hong Kong"
      title="IT support for offices in Hong Kong"
      lede="VK International Limited is based in Tsim Sha Tsui and works with offices across Hong Kong. We buy hardware, support desks remotely or on site, and move office IT."
      sections={[
        { heading: "What is covered", body: "Hardware procurement, remote support, onsite visits, office IT relocation, maintenance contracts, and office supplies such as toners, stationery, and furniture." },
        { heading: "Remote and onsite", body: "Remote tickets can be handled from the Hong Kong desk or with MSP Professionals in Kishtwar, India. Onsite work is arranged from Tsim Sha Tsui for Kowloon, Hong Kong Island, and the New Territories. Response times are [CONFIRM]." },
        { heading: "How to start", body: "Call or WhatsApp +852 5428 3764, or email support@vkinternationallimited.com. Say whether you need hardware, a contract, or a move date." },
      ]}
    />
  );
}
