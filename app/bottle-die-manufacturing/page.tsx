import type { Metadata } from "next";
import Image from "next/image";

import { PageHeader } from "@/components/PageHeader";
import { ProductCard } from "@/components/ProductCard";
import { buildMetadata } from "@/lib/seo";
import { products } from "@/lib/products";

export const metadata: Metadata = buildMetadata({
  title: "Bottle Die Manufacturing",
  description: "Custom die manufacturing with micron-level tolerance for PET bottle neck, body, and closure precision.",
  path: "/bottle-die-manufacturing",
});

const dieProducts = products.filter((item) => item.category === "Bottle Die");

export default function BottleDieManufacturingPage() {
  return (
    <>
      <PageHeader
        title="Bottle Die Manufacturing"
        description="Custom die solutions engineered for production longevity, tight tolerance, and predictable cycle quality."
      />

      <section className="section-shell grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="card-surface overflow-hidden">
          <Image src="/images/die-process.svg" alt="Bottle die precision process" width={860} height={630} className="h-full w-full object-cover" />
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {[
            ["01", "Material Selection", "Tool steel and alloy selection based on cycle and output goals."],
            ["02", "Precision Machining", "CNC + EDM process to maintain dimensional stability."],
            ["03", "Validation", "Runout testing, polish checks, and trial cycles before dispatch."],
          ].map(([step, title, description]) => (
            <article key={title} className="card-surface p-5">
              <p className="text-sm font-bold text-accent">Step {step}</p>
              <h2 className="mt-2 font-heading text-xl font-bold">{title}</h2>
              <p className="mt-3 text-sm text-muted">{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-shell mt-12">
        <h2 className="mb-5 font-heading text-3xl font-black">Custom Die Models</h2>
        <div className="grid gap-5 md:grid-cols-2">
          {dieProducts.map((product) => (
            <ProductCard
              key={product.slug}
              title={product.name}
              description={product.summary}
              image={product.heroImage}
              highlights={Object.entries(product.technicalSpecs)
                .slice(0, 3)
                .map(([key, value]) => `${key}: ${value}`)}
              href={`/products/${product.slug}`}
              badge="Custom Die"
            />
          ))}
        </div>
      </section>
    </>
  );
}
