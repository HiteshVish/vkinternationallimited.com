export function SectionHeading({ eyebrow, title, aside }: { eyebrow?: string; title: string; aside?: string }) {
  return (
    <div className="grid items-end gap-6 border-t-[4px] border-separator pt-8 lg:grid-cols-12">
      <div className="lg:col-span-7">
        {eyebrow ? <p className="mb-3 font-[family-name:var(--font-jetbrains)] text-[12px] uppercase tracking-[0.08em] text-muted">{eyebrow}</p> : null}
        <h2 className="font-[family-name:var(--font-fraunces)] text-[34px] font-medium leading-[1.05] tracking-[-0.02em] text-text lg:text-[48px]">{title}</h2>
      </div>
      {aside ? <p className="text-[16px] leading-7 text-muted lg:col-span-5">{aside}</p> : null}
    </div>
  );
}
