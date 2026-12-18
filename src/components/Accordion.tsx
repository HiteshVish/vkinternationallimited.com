"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function Accordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="flex flex-col">
      {items.map((item, i) => {
        const on = open === i;
        return (
          <div key={item.q} className="border-b border-border">
            <button type="button" className="flex w-full items-center justify-between gap-4 py-5 text-left" aria-expanded={on} onClick={() => setOpen(on ? null : i)}>
              <span className="font-[family-name:var(--font-fraunces)] text-[20px] text-text">{item.q}</span>
              <ArrowRight className={`h-4 w-4 shrink-0 text-accent transition-transform ${on ? "rotate-90" : ""}`} strokeWidth={1.5} aria-hidden />
            </button>
            <AnimatePresence initial={false}>
              {on ? (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden">
                  <p className="pb-5 text-[16px] leading-[25.6px] text-muted">{item.a}</p>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
