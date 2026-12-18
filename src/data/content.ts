export const services = [
  { title: "Remote & Offsite IT Support", body: "Helpdesk and remote resolution for Hong Kong teams that cannot wait for a site visit.", icon: "headphones" as const },
  { title: "Home IT Support", body: "Onsite troubleshooting, setup, and user coaching for home offices and small teams.", icon: "wrench" as const },
  { title: "Customized Maintenance Contracts", body: "Annual contracts with defined SLAs, spare stock, and scheduled health checks.", icon: "shield-check" as const },
  { title: "Hardware & Accessories", body: "Laptops, desktops, networking, and peripherals sourced at competitive rates.", icon: "laptop" as const },
  { title: "One-Stop Office Solutions", body: "Cabling, desks, printers, and stationery coordinated with the IT rollout.", icon: "building-2" as const },
  { title: "Project Outsourcing", body: "Scoped delivery when your internal team needs extra engineers for a cutover.", icon: "briefcase" as const },
];

export const models = [
  { title: "One-time Project", body: "A defined scope, fixed timeline, and a single handover." },
  { title: "Maintenance Contract", body: "Recurring coverage with response targets and scheduled visits." },
  { title: "On-demand Support", body: "Call us when something breaks. Billed against an agreed rate card." },
];

export const faqs = [
  { q: "How fast can you respond in Hong Kong?", a: "Remote tickets are triaged the same business day. Onsite visits in Kowloon and Hong Kong Island are scheduled against the SLA on your contract." },
  { q: "Do you supply hardware as well as install it?", a: "Yes. We source, image, deliver, and rack equipment, then stay on for support if you want a contract." },
  { q: "Can you move an office over a weekend?", a: "Yes. We pre-stage cabling and assets, then cut over overnight so desks are live before the next business morning." },
  { q: "Is the first consultation free?", a: "Yes. The first scoping call and site survey recommendation are free." },
];

export const catalog = [
  { title: "Laptops & Desktops", body: "Business laptops and desktops, imaged before they reach the desk.", icon: "laptop" as const },
  { title: "Servers & Networking", body: "Racks, switches, firewalls, and wireless for small and mid-size offices.", icon: "server-cog" as const },
  { title: "Monitors & Peripherals", body: "Displays, docks, headsets, and input devices matched to the seat count.", icon: "monitor" as const },
  { title: "Printers & Toners", body: "Workgroup printers with toner supply built into the same order.", icon: "printer" as const },
  { title: "Accessories & Cables", body: "Patch leads, keystones, and the small parts that stall a rollout.", icon: "cable" as const },
  { title: "Office Furniture & Stationery", body: "Desks, chairs, and day-to-day supplies alongside the hardware.", icon: "sofa" as const },
];

export const procSteps = [
  { n: "01", title: "Requirement", body: "We capture seat count, brands, and the date desks must be live." },
  { n: "02", title: "Quote", body: "A clear quote with lead times, warranty, and what is included in setup." },
  { n: "03", title: "Sourcing", body: "We buy, check, and image hardware before it leaves the warehouse." },
  { n: "04", title: "Delivery & Setup", body: "Delivered, placed, and tested at the desk or in the rack." },
];

export const principles = [
  { title: "Reliability", body: "We show up on the window we committed to, and we stay until the desk is live." },
  { title: "Transparency", body: "Quotes, lead times, and SLAs are written down before work starts." },
  { title: "Speed", body: "Same-week sourcing for standard hardware and weekend cutovers when the calendar demands it." },
  { title: "Value", body: "Competitive hardware pricing without stripping warranty or imaging." },
];

export const projects = [
  { slug: "blaze-consultancy-office-relocation", category: "Relocation", title: "[CONFIRM] Blaze Consultancy office move", body: "Weekend move. Client name and seat count are not confirmed.", image: "/images/case-study/image_1.png" },
  { slug: "corporate-hardware-rollout", category: "Procurement", title: "Workstation rollout [CONFIRM count]", body: "Laptops imaged and placed on desks. The 50+ figure is unconfirmed.", image: "/images/home/image_6.png" },
  { slug: "small-office-it-setup", category: "Setup", title: "Small Office Complete IT Setup", body: "Network, workstations, and printers commissioned in one visit.", image: "/images/home/image_5.png" },
  { slug: "retail-amc", category: "Support", title: "Annual Maintenance Contract for a Retail Chain", body: "Scheduled visits and a spare-parts buffer across stores.", image: "/images/home/image_2.png" },
  { slug: "multi-site-remote-support", category: "Support", title: "Remote Support for Multi-site Business", body: "One helpdesk covering several Hong Kong locations.", image: "/images/home/image_3.png" },
  { slug: "hardware-refresh", category: "Procurement", title: "Hardware Refresh Programme", body: "Phased replacement of aging desktops without a business-day outage.", image: "/images/home/image_4.png" },
];

export const filters = ["All", "Relocation", "Procurement", "Setup", "Support"];
