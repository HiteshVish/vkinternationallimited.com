import type { Metadata } from "next";

export const SITE_NAME = "VK International Limited";
export const SITE_SHORT = "VK International";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.NODE_ENV === "development"
    ? "http://localhost:3000"
    : "https://www.vkinternationallimited.com");

// Search engines may index only when this is a Vercel production deploy AND ALLOW_INDEXING=true.
// Leave ALLOW_INDEXING unset while the site is under review so it stays noindex.
export const isProduction = process.env.VERCEL_ENV === "production" && process.env.ALLOW_INDEXING === "true";

export const business = {
  name: SITE_NAME,
  shortName: SITE_SHORT,
  email: "support@vkinternationallimited.com",
  phone: "+852 5428 3764",
  phoneHref: "tel:+85254283764",
  whatsapp: "https://wa.me/85254283764",
  street: "Unit 212, 2/F, Kin Wing Commercial Building, 24-30 Kin Wing Street",
  locality: "Tuen Mun",
  region: "New Territories",
  country: "Hong Kong",
  addressCountry: "HK",
  fullAddress:
    "Unit 212, 2/F, Kin Wing Commercial Building, 24-30 Kin Wing Street, Tuen Mun, Hong Kong",
  maps: "https://www.google.com/maps/search/?api=1&query=Unit+212+2%2FF+Kin+Wing+Commercial+Building+24-30+Kin+Wing+Street+Tuen+Mun+Hong+Kong",
  mapsEmbed:
    "https://maps.google.com/maps?q=Unit%20212%202%2FF%20Kin%20Wing%20Commercial%20Building%2024-30%20Kin%20Wing%20Street%20Tuen%20Mun%20Hong%20Kong&z=16&output=embed",
  india: {
    name: "MSP Professionals",
    place: "Kishtwar, Jammu and Kashmir, India",
    phone: "+91 8716917956",
    phoneHref: "tel:+918716917956",
  },
  areas: ["Hong Kong", "Kowloon", "Tsim Sha Tsui", "Hong Kong Island", "New Territories"],
};

export function pageMeta(input: { title: string; description: string; path: string; locale?: "en-HK" | "zh-HK" }): Metadata {
  const enPath = input.path.replace(/^\/zh-hk/, "") || "/";
  const zhPath = enPath === "/" ? "/zh-hk" : `/zh-hk${enPath}`;
  const url = new URL(input.locale === "zh-HK" ? zhPath : enPath, SITE_URL).toString();
  return {
    title: input.title,
    description: input.description,
    alternates: {
      canonical: url,
      languages: {
        "en-HK": new URL(enPath, SITE_URL).toString(),
        "zh-HK": new URL(zhPath, SITE_URL).toString(),
        "x-default": new URL(enPath, SITE_URL).toString(),
      },
    },
    robots: isProduction
      ? { index: true, follow: true }
      : { index: false, follow: false, nocache: true },
    openGraph: {
      type: "website",
      locale: input.locale === "zh-HK" ? "zh_HK" : "en_HK",
      siteName: SITE_NAME,
      url,
      title: `${input.title} | ${SITE_NAME}`,
      description: input.description,
    },
    twitter: {
      card: "summary_large_image",
      title: `${input.title} | ${SITE_NAME}`,
      description: input.description,
    },
  };
}
