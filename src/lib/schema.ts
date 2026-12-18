import { business, SITE_NAME, SITE_URL } from "./seo";
import { serviceDetails } from "@/data/serviceDetails";

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    name: SITE_NAME,
    legalName: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/images/logo.png`,
    image: `${SITE_URL}/images/logo.png`,
    email: business.email,
    telephone: business.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: business.street,
      addressLocality: business.locality,
      addressRegion: business.region,
      addressCountry: business.addressCountry,
    },
    areaServed: business.areas.map((name) => ({ "@type": "Place", name })),
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: business.phone,
        email: business.email,
        contactType: "customer support",
        areaServed: "HK",
        availableLanguage: ["English", "Chinese"],
      },
    ],
    knowsAbout: [
      "IT hardware procurement",
      "remote IT support",
      "onsite IT support",
      "office IT relocation",
      "IT maintenance contracts",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "IT services",
      itemListElement: serviceDetails.map((service) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: service.title, description: service.description },
      })),
    },
  };
}

export function webSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: "en-HK",
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  };
}

export function webPageSchema(path: string, name: string, description: string, language = "en-HK") {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name,
    description,
    url: new URL(path, SITE_URL).toString(),
    inLanguage: language,
    isPartOf: { "@type": "WebSite", url: SITE_URL, name: SITE_NAME },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: new URL(item.path, SITE_URL).toString(),
    })),
  };
}

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export function articleSchema(input: { title: string; description: string; path: string; datePublished: string; dateModified: string; locale?: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: input.title,
    description: input.description,
    datePublished: input.datePublished,
    dateModified: input.dateModified,
    inLanguage: input.locale ?? "en-HK",
    author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL, logo: { "@type": "ImageObject", url: `${SITE_URL}/images/logo.png` } },
    mainEntityOfPage: new URL(input.path, SITE_URL).toString(),
  };
}

export function videoObjectSchema(video: { title: string; description: string; uploadDate: string; url: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: video.title,
    description: video.description,
    uploadDate: video.uploadDate,
    contentUrl: video.url,
    embedUrl: video.url,
  };
}

export function reviewSchema(review: { author: string; body: string; date: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Review",
    author: { "@type": "Person", name: review.author },
    reviewBody: review.body,
    datePublished: review.date,
    itemReviewed: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  };
}

export function serviceSchema(name: string, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    provider: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    areaServed: business.areas.map((place) => ({ "@type": "Place", name: place })),
  };
}
