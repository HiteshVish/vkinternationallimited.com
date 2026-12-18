"use client";

import { motion } from "framer-motion";
import { usePathname } from "next/navigation";

export function PageFade({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  return (
    <motion.div id="content" key={path} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3, ease: "easeOut" }}>
      {children}
    </motion.div>
  );
}
