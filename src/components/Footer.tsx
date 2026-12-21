import Image from "next/image";
import Link from "next/link";
import { contact } from "@/data/site";
import { localizedPath, type SiteLocale } from "@/lib/i18n";

export function Footer({ locale }: { locale: SiteLocale }) {
  const zh = locale === "zh-HK";
  const links = [
    { href: "/services", label: zh ? "服務" : "Services" },
    { href: "/services/it-hardware-procurement", label: zh ? "硬件採購" : "Hardware procurement" },
    { href: "/services/office-it-relocation", label: zh ? "辦公室資訊科技搬遷" : "Office IT relocation" },
    { href: "/blog", label: zh ? "實用指南" : "Guides" },
    { href: "/privacy", label: zh ? "私隱政策" : "Privacy" },
    { href: "/terms", label: zh ? "條款" : "Terms" },
  ];
  return (
    <footer className="bg-surface-1">
      <div className="section-sep" aria-hidden />
      <div className="mx-auto grid max-w-[1200px] gap-10 px-5 py-14 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <Image src="/images/logo.png" alt="VK International Limited" width={72} height={72} className="logo-badge h-16 w-16 rounded-full object-cover" />
          <p className="mt-4 max-w-sm text-[15px] leading-6 text-muted">{zh ? "為香港企業提供硬件、上門支援及辦公室搬遷服務。" : "Hardware, onsite support, and office moves for Hong Kong companies."}</p>
        </div>
        <div className="text-[15px] leading-7 text-muted lg:col-span-4">
          <p className="text-text"><a className="link-underline" href={contact.maps}>VK International Limited, {contact.address}</a></p>
          <p className="mt-2 tabular-nums"><a className="link-underline text-accent" href={contact.phoneHref}>{contact.phone}</a></p>
          <p><a className="link-underline break-all text-accent sm:break-normal" href={`mailto:${contact.email}`}>{contact.email}</a></p>
        </div>
        <div className="flex flex-col gap-2 text-[15px] lg:col-span-3">
          {links.map((link) => (
            <Link key={link.href} href={localizedPath(link.href, locale)} className="link-underline text-muted">{link.label}</Link>
          ))}
        </div>
      </div>
      <div className="border-t border-border px-5 py-4 text-[13px] text-muted lg:px-8">
        <div className="mx-auto max-w-[1200px]">© {new Date().getFullYear()} VK International Limited</div>
      </div>
    </footer>
  );
}
