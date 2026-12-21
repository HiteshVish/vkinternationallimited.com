"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { contact } from "@/data/site";

export function HeroFrame() {
  return (
    <motion.figure
      className="relative overflow-hidden rounded-2xl border border-border bg-surface-1 p-2 shadow-[0_24px_60px_-24px_rgba(92,62,138,0.34)]"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-surface-2 sm:aspect-[16/11] lg:aspect-[5/4] xl:aspect-[4/3]">
        <Image
          src="/images/home/image_1.jpg"
          alt="IT engineers walking past a glass-walled server room behind network switches, laptops, and coiled Cat6A cables in a bright Hong Kong office"
          fill
          priority
          className="object-cover object-[42%_28%]"
          sizes="(min-width: 1024px) 48vw, 100vw"
        />

        {/* Crisp bottom gradient scrim for legible caption bar */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#131026]/85 via-[#131026]/35 to-transparent"
          aria-hidden
        />

        {/* Sleek floating bottom bar inside photo */}
        <figcaption className="absolute inset-x-3 bottom-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/20 bg-[#141229]/75 px-4 py-3 text-white backdrop-blur-md sm:inset-x-4 sm:bottom-4 sm:px-5">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#a98ee0]/25 text-[#d9ccf7]">
              <MapPin className="h-4 w-4" strokeWidth={1.75} aria-hidden />
            </span>
            <div>
              <p className="font-[family-name:var(--font-jetbrains)] text-[10px] uppercase tracking-[0.1em] text-[#cbbbe8]">
                {contact.district}
              </p>
              <p className="text-[13px] font-medium leading-tight text-white sm:text-[14px]">
                Kin Wing Commercial Building
              </p>
            </div>
          </div>
          <span className="hidden rounded-full border border-white/20 bg-white/10 px-3 py-1 font-[family-name:var(--font-jetbrains)] text-[10px] uppercase tracking-[0.08em] text-white/90 sm:inline-flex">
            IT · Web · Relocation · Hardware
          </span>
        </figcaption>
      </div>
    </motion.figure>
  );
}
