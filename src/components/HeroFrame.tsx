"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export function HeroFrame() {
  return (
    <motion.div
      className="border border-border bg-alt p-2"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
    >
      {/* TODO: Replace with real photo of the Chevalier House office or a recent install. */}
      <Image
        src="/images/home/image_1.png"
        alt="Placeholder photograph of Hong Kong, pending a real office photo"
        width={960}
        height={660}
        priority
        className="aspect-[16/11] w-full object-cover" sizes="(min-width: 1024px) 40vw, 100vw"
      />
    </motion.div>
  );
}
