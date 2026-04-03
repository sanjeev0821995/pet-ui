"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import type { GalleryItem } from "@/lib/types";

export function GalleryLightbox({ items }: { items: GalleryItem[] }) {
  const [active, setActive] = useState<GalleryItem | null>(null);

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <button
            key={item.title}
            type="button"
            className="card-surface overflow-hidden text-left transition hover:border-accent/50"
            onClick={() => setActive(item)}
          >
            <Image src={item.image} alt={item.title} width={640} height={420} className="h-48 w-full object-cover" />
            <div className="p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-accent">{item.category}</p>
              <h3 className="mt-1 font-heading text-lg font-bold">{item.title}</h3>
            </div>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {active ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4"
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="max-w-4xl overflow-hidden rounded-2xl border border-white/20 bg-slate-950"
              onClick={(event) => event.stopPropagation()}
            >
              <Image src={active.image} alt={active.title} width={1400} height={900} className="h-auto w-full object-cover" />
              <div className="p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-orange-300">{active.category}</p>
                <h3 className="mt-1 text-xl font-semibold text-white">{active.title}</h3>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
