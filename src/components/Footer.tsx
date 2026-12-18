import Image from "next/image";
import Link from "next/link";
import { contact } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-5 py-14 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <Image src="/images/logo.png" alt="VK International Limited" width={72} height={72} className="h-16 w-16 rounded-full object-cover" />
          <p className="mt-3 max-w-sm text-[15px] leading-6 text-muted">Hardware, onsite support, and office moves for Hong Kong companies.</p>
        </div>
        <div className="text-[15px] leading-7 text-muted lg:col-span-4">
          <p className="text-text"><a className="link-underline" href={contact.maps}>VK International Limited, {contact.address}</a></p>
          <p className="mt-2 tabular-nums"><a className="link-underline text-accent" href={contact.phoneHref}>{contact.phone}</a></p>
          <p><a className="link-underline text-accent" href={`mailto:${contact.email}`}>{contact.email}</a></p>
          <p className="mt-3">Hours: [CONFIRM] weekdays, 9:00–18:00 HKT</p>
        </div>
        <div className="flex flex-col gap-2 text-[15px] lg:col-span-3">
          <Link href="/services" className="link-underline text-muted">Services</Link>
          <Link href="/procurement" className="link-underline text-muted">Procurement</Link>
          <Link href="/projects" className="link-underline text-muted">Projects</Link>
          <Link href="/hong-kong-it-support" className="link-underline text-muted">Hong Kong IT support</Link>
          <Link href="/about-us#terms" className="link-underline text-muted">Terms</Link>
        </div>
      </div>
      <div className="border-t border-border px-5 py-4 text-[13px] text-muted lg:px-8">
        <div className="mx-auto max-w-[1200px]">© {new Date().getFullYear()} VK International Limited</div>
      </div>
    </footer>
  );
}
