"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export function HeroSection() {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  return (
    <section ref={ref} className="relative overflow-hidden border-b border-line/70 py-18 sm:py-24">
      <motion.div style={{ y }} className="absolute inset-0 opacity-25">
        <div className="grid-overlay h-full w-full" />
      </motion.div>

      <div className="section-shell relative grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="mb-4 inline-flex rounded-full border border-accent/40 bg-accent/10 px-4 py-1 text-xs uppercase tracking-[0.2em] text-accent">
            Futuristic Factory Grade Engineering
          </p>
          <h1 className="font-heading text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
            Precision Engineering for PET Packaging Solutions
          </h1>
          <p className="mt-6 max-w-2xl text-base text-muted sm:text-lg">
            We build advanced PET blowing machines, custom bottle dies, and scalable bottle manufacturing systems with unmatched reliability,
            speed, and precision.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="pulse-glow rounded-xl bg-accent px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5"
            >
              Get Quote
            </Link>
            <Link
              href="/pet-blowing-machines"
              className="rounded-xl border border-line bg-surface px-5 py-3 text-sm font-bold text-foreground transition hover:border-accent"
            >
              View Products
            </Link>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="card-surface relative overflow-hidden p-4"
        >
          <Image
            src="/images/hero-machinery.svg"
            alt="Automated PET blowing machine hero visual"
            width={800}
            height={540}
            className="h-auto w-full rounded-xl"
            priority
          />
        </motion.div>
      </div>
    </section>
  );
}
