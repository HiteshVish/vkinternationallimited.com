import { Button } from "./Button";

export function CtaBand({ title = "Tell us what the office needs." }: { title?: string }) {
  return (
    <section className="grid items-end gap-6 border-t-[4px] border-separator pt-10 lg:grid-cols-12">
      <h2 className="font-[family-name:var(--font-fraunces)] text-[32px] leading-[1.1] text-text lg:col-span-8 lg:text-[44px]">{title}</h2>
      <div className="lg:col-span-4 lg:text-right">
        <Button href="/contact">Contact the desk</Button>
      </div>
    </section>
  );
}
