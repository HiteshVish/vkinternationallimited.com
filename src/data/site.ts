export const nav = [
  { href: "/services", label: "Services", index: "01" },
  { href: "/procurement", label: "Procurement", index: "02" },
  { href: "/projects", label: "Projects", index: "03" },
  { href: "/partners", label: "Partners", index: "04" },
  { href: "/about-us", label: "About Us", index: "05" },
  { href: "/contact", label: "Contact", index: "06" },
];

export const hero = {
  eyebrow: "01 // Hardware, cabling & office relocations — est. Hong Kong",
  title: "IT that shows up when the office needs it.",
  body: "We buy, install, support, and move office IT hardware in Hong Kong. No SaaS platforms, no vague promises—just practical on-site engineering, structured cabling, hardware setup, and rapid office moves managed from Kin Wing Commercial Building, Tuen Mun.",
};

export const contact = {
  phone: "+852 5428 3764",
  phoneHref: "tel:+85254283764",
  whatsapp: "https://wa.me/85254283764",
  email: "support@vkinternationallimited.com",
  address: "Unit 212, 2/F, Kin Wing Commercial Building, 24-30 Kin Wing Street, Tuen Mun, Hong Kong",
  maps: "https://www.google.com/maps/search/?api=1&query=Unit+212+2%2FF+Kin+Wing+Commercial+Building+24-30+Kin+Wing+Street+Tuen+Mun+Hong+Kong",
  indiaPhone: "+91 8716917956",
  indiaPhoneHref: "tel:+918716917956",
  district: "Tuen Mun, HK",
};

export const logos = [
  { name: "MSP Professionals", note: "Associate in Kishtwar, Jammu and Kashmir, India. Remote IT support. Phone +91 8716917956." },
  { name: "VK SMARTTECHENTERPRISES.COM INDIA", note: "Partner in India." },
  { name: "[CONFIRM] Blaze Consultancy", note: "Named in an earlier draft. Confirm before publishing." },
] as const;

export type HomeService = {
  title: string;
  body?: string;
  points?: string[];
  href: string;
  link: string;
};

export const homeServices: HomeService[] = [
  {
    title: "IT Services",
    body: "Procurement, IT services, office relocation, remote and onsite support, and cover support.",
    href: "/services",
    link: "Explore IT services",
  },
  {
    title: "Web Development",
    body: "Custom websites and web applications built and maintained for your organization.",
    href: "/contact",
    link: "Discuss a project",
  },
  {
    title: "Projects",
    points: [
      "VK Smarttech — Computerized screening system for Money Exchange Operator applicants for MSO License.",
      "BLM-CaliberFlow — AI-driven, full-fledged accounting application package for import and export.",
      "Website & mobile app for Victoria Recreation Club, Hong Kong.",
    ],
    href: "/projects",
    link: "View projects",
  },
  {
    title: "Office Requirements",
    points: [
      "Stationery, printer contracts, refills, and everyday supplies at best prices.",
      "Intra- and inter-office relocations — quotes available, with weekend special offers.",
    ],
    href: "/contact",
    link: "Request a quote",
  },
  {
    title: "IT Hardware and Software Procurement",
    points: [
      "Registered Microsoft Partner.",
      "Procurement arrangements with TechData, HP, Dell, and Ingram.",
    ],
    href: "/procurement",
    link: "Procurement catalog",
  },
];

export const featuredProjects = [
  { slug: "blaze-consultancy-office-relocation", image: "/images/home/image_4.jpg", tag: "Relocation · [CONFIRM] Central", title: "Office move for [CONFIRM] Blaze Consultancy", body: "Weekend move of desks, phones, and the rack. Seat count [CONFIRM]." },
  { slug: "small-office-it-setup", image: "/images/home/image_5.jpg", tag: "Setup", title: "Small office setup", body: "Network, desks, and printers in one visit. Client [CONFIRM]." },
  { slug: "corporate-hardware-rollout", image: "/images/home/image_6.jpg", tag: "Procurement", title: "Workstation rollout", body: "Machines imaged before they reached the desks. Count [CONFIRM]." },
];
