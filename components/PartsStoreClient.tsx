"use client";

import { useMemo, useState } from "react";

import { ProductCard } from "@/components/ProductCard";
import type { StorePart } from "@/lib/types";

export function PartsStoreClient({ parts }: { parts: StorePart[] }) {
  const [quoteIds, setQuoteIds] = useState<string[]>([]);

  const grouped = useMemo(() => {
    return {
      Valves: parts.filter((part) => part.category === "Valves"),
      "PLC Systems": parts.filter((part) => part.category === "PLC Systems"),
      "Pneumatic Cylinders": parts.filter((part) => part.category === "Pneumatic Cylinders"),
    };
  }, [parts]);

  const quoteItems = parts.filter((part) => quoteIds.includes(part.id));

  function addToQuote(id: string) {
    setQuoteIds((current) => (current.includes(id) ? current : [...current, id]));
  }

  function removeFromQuote(id: string) {
    setQuoteIds((current) => current.filter((item) => item !== id));
  }

  return (
    <div className="space-y-12">
      {(Object.keys(grouped) as Array<keyof typeof grouped>).map((category) => (
        <section key={category}>
          <h2 className="mb-4 font-heading text-2xl font-black">{category}</h2>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {grouped[category].map((part) => (
              <ProductCard
                key={part.id}
                title={part.name}
                description={part.summary}
                image={part.image}
                highlights={part.specs}
                badge={part.category}
                onAction={() => addToQuote(part.id)}
                actionLabel={quoteIds.includes(part.id) ? "Added" : "Add to quote"}
              />
            ))}
          </div>
        </section>
      ))}

      <section className="card-surface p-6">
        <h3 className="font-heading text-xl font-bold">Inquiry / Add to Quote</h3>
        {quoteItems.length === 0 ? (
          <p className="mt-3 text-sm text-muted">Select products to create your quote request list.</p>
        ) : (
          <ul className="mt-4 space-y-2">
            {quoteItems.map((item) => (
              <li key={item.id} className="flex items-center justify-between rounded-lg border border-line px-3 py-2 text-sm">
                <span>{item.name}</span>
                <button type="button" onClick={() => removeFromQuote(item.id)} className="text-xs text-accent">
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
        <a
          href={`/contact?topic=Machine%20Parts%20Quote&items=${encodeURIComponent(quoteItems.map((item) => item.name).join(", "))}`}
          className="mt-5 inline-flex rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white"
        >
          Send quote inquiry
        </a>
      </section>
    </div>
  );
}
