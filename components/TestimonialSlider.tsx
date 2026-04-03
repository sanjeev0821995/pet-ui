"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export function TestimonialSlider({
  items,
}: {
  items: Array<{ quote: string; author: string }>;
}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setIndex((current) => (current + 1) % items.length);
    }, 4200);

    return () => window.clearInterval(interval);
  }, [items.length]);

  return (
    <section className="card-surface p-7">
      <p className="mb-4 text-xs uppercase tracking-[0.18em] text-accent">Client Feedback</p>
      <AnimatePresence mode="wait">
        <motion.blockquote
          key={items[index].quote}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.35 }}
        >
          <p className="text-lg font-medium leading-relaxed text-foreground">
            &ldquo;{items[index].quote}&rdquo;
          </p>
          <footer className="mt-4 text-sm text-muted">- {items[index].author}</footer>
        </motion.blockquote>
      </AnimatePresence>
      <div className="mt-5 flex gap-2">
        {items.map((item, dotIndex) => (
          <button
            key={item.author}
            type="button"
            className={`h-2 w-7 rounded-full transition ${dotIndex === index ? "bg-accent" : "bg-line"}`}
            onClick={() => setIndex(dotIndex)}
            aria-label={`Show testimonial ${dotIndex + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
