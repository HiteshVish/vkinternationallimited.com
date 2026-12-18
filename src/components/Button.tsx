import Link from "next/link";
import { clsx } from "clsx";

type Props = {
  href?: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
};

export function Button({ href, children, variant = "primary", className, type = "button", disabled }: Props) {
  const cls = clsx(
    variant === "primary"
      ? "inline-flex items-center rounded-[6px] bg-accent px-4 py-2.5 text-[15px] font-medium text-on-accent transition-opacity duration-200 hover:opacity-90 disabled:opacity-60"
      : "link-underline inline-flex items-center text-[15px] font-medium text-accent",
    className,
  );
  if (href) return <Link href={href} className={cls}>{children}</Link>;
  return <button type={type} className={cls} disabled={disabled}>{children}</button>;
}
