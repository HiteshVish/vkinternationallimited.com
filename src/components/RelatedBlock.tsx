import Link from "next/link";

export function RelatedBlock({
  title,
  links,
}: {
  title: string;
  links: { href: string; label: string }[];
}) {
  if (links.length === 0) return null;
  return (
    <section className="mt-14 border-t border-border pt-8">
      <h2 className="font-[family-name:var(--font-fraunces)] text-[28px]">{title}</h2>
      <ul className="mt-4 space-y-2 text-[16px]">
        {links.map((link) => (
          <li key={link.href}>
            <Link className="link-underline text-accent" href={link.href}>{link.label}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ServiceAreas({ zh = false }: { zh?: boolean }) {
  const links = [
    { href: zh ? "/zh-hk/hong-kong-it-support" : "/hong-kong-it-support", label: zh ? "香港資訊科技支援" : "Hong Kong IT support" },
    { href: zh ? "/zh-hk/tsim-sha-tsui-it-support" : "/tsim-sha-tsui-it-support", label: zh ? "尖沙咀" : "Tsim Sha Tsui" },
    { href: zh ? "/zh-hk/kowloon-it-support" : "/kowloon-it-support", label: zh ? "九龍" : "Kowloon" },
    { href: zh ? "/zh-hk/india-it-support" : "/india-it-support", label: zh ? "印度伙伴" : "India associate" },
  ];
  return <RelatedBlock title={zh ? "服務地區" : "Service areas"} links={links} />;
}
