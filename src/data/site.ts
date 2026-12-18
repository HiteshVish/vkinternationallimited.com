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
  body: "We buy, install, support, and move office IT hardware in Hong Kong. No SaaS platforms, no vague promises—just practical on-site engineering, structured cabling, hardware setup, and rapid office moves managed from Chevalier House, Tsim Sha Tsui.",
};

export const contact = {
  phone: "+852 5428 3764",
  phoneHref: "tel:+85254283764",
  whatsapp: "https://wa.me/85254283764",
  email: "support@vkinternationallimited.com",
  address: "Unit 308, 3/F, Chevalier House, 45-51 Chatham Road South, Tsim Sha Tsui, Kowloon, Hong Kong",
  maps: "https://www.google.com/maps/search/?api=1&query=Unit+308+3+F+Chevalier+House+45-51+Chatham+Road+South+Tsim+Sha+Tsui+Kowloon+Hong+Kong",
  indiaPhone: "+91 8716917956",
  indiaPhoneHref: "tel:+918716917956",
  district: "Tsim Sha Tsui, HK",
};

export const logos = [
  { name: "MSP Professionals", note: "Associate in Kishtwar, Jammu and Kashmir, India. Remote IT support. Phone +91 8716917956." },
  { name: "[CONFIRM] Blaze Consultancy", note: "Named in an earlier draft. Confirm before publishing." },
] as const;

export const homeServices = [
  { title: "Office IT Relocation", body: "Dismantling, safe packing, transit, network cabling, and rapid Monday-morning deployment.", href: "/services", link: "Relocation services" },
  { title: "Hardware Procurement", body: "Sourcing workstations, servers, network switches, and NAS. We test every machine before delivery.", href: "/procurement", link: "Procurement catalog" },
  { title: "Network & Infrastructure", body: "Structured Ethernet, Wi-Fi access points, server racks, and physical firewall configuration.", href: "/services", link: "Network setup" },
  { title: "On-Site & Remote Support", body: "Hands-on troubleshooting, hardware replacements, and remote IT backed by MSP Professionals.", href: "/services", link: "Support models" },
];

export const featuredProjects = [
  { slug: "blaze-consultancy-office-relocation", image: "/images/home/image_4.png", tag: "Relocation · [CONFIRM] Central", title: "Office move for [CONFIRM] Blaze Consultancy", body: "Weekend move of desks, phones, and the rack. Seat count [CONFIRM]." },
  { slug: "small-office-it-setup", image: "/images/home/image_5.png", tag: "Setup", title: "Small office setup", body: "Network, desks, and printers in one visit. Client [CONFIRM]." },
  { slug: "corporate-hardware-rollout", image: "/images/home/image_6.png", tag: "Procurement", title: "Workstation rollout", body: "Machines imaged before they reached the desks. Count [CONFIRM]." },
];
