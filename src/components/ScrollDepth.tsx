"use client";

import { useEffect } from "react";

export function ScrollDepth() {
  useEffect(() => {
    const marks = new Set<number>();
    function onScroll() {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      if (height <= 0 || typeof window.gtag !== "function") return;
      const depth = Math.round((window.scrollY / height) * 100);
      for (const mark of [50, 90]) {
        if (depth >= mark && !marks.has(mark)) {
          marks.add(mark);
          window.gtag("event", "scroll_depth", { percent: String(mark) });
        }
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return null;
}
