export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="border-t border-border">
      {items.map((item) => (
        <details key={item.q} className="border-b border-border py-4">
          <summary className="cursor-pointer font-[family-name:var(--font-fraunces)] text-[20px] text-text">{item.q}</summary>
          <p className="mt-3 max-w-3xl text-[16px] leading-7 text-muted">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
