"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

type ProductCardProps = {
  title: string;
  description: string;
  image: string;
  highlights?: string[];
  href?: string;
  badge?: string;
  actionLabel?: string;
  onAction?: () => void;
};

export function ProductCard({
  title,
  description,
  image,
  highlights = [],
  href,
  badge,
  actionLabel = "Add to quote",
  onAction,
}: ProductCardProps) {
  return (
    <motion.article whileHover={{ y: -6 }} transition={{ duration: 0.2 }} className="card-surface overflow-hidden">
      <Image src={image} alt={title} width={640} height={400} className="h-48 w-full object-cover" />
      <div className="space-y-3 p-5">
        {badge ? (
          <span className="inline-flex rounded-full border border-accent/30 bg-accent/10 px-2.5 py-1 text-xs font-semibold text-accent">
            {badge}
          </span>
        ) : null}
        <h3 className="font-heading text-xl font-bold">{title}</h3>
        <p className="text-sm text-muted">{description}</p>
        {highlights.length > 0 ? (
          <ul className="space-y-1 text-xs text-muted">
            {highlights.map((point) => (
              <li key={point}>- {point}</li>
            ))}
          </ul>
        ) : null}

        <div className="flex flex-wrap gap-3 pt-1">
          {href ? (
            <Link href={href} className="rounded-lg border border-line px-3 py-2 text-xs font-semibold transition hover:border-accent">
              View details
            </Link>
          ) : null}
          {onAction ? (
            <button
              type="button"
              onClick={onAction}
              className="rounded-lg bg-accent px-3 py-2 text-xs font-semibold text-white transition hover:opacity-90"
            >
              {actionLabel}
            </button>
          ) : null}
        </div>
      </div>
    </motion.article>
  );
}
