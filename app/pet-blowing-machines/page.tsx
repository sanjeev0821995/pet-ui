import type { Metadata } from "next";

import { PageHeader } from "@/components/PageHeader";
import { ProductCard } from "@/components/ProductCard";
import { buildMetadata } from "@/lib/seo";
import { products } from "@/lib/products";

export const metadata: Metadata = buildMetadata({
  title: "PET Blowing Machines",
  description: "Explore high-performance PET blowing machines with detailed specs and production use cases.",
  path: "/pet-blowing-machines",
});

const machineProducts = products.filter((item) => item.category === "PET Blowing Machine");

export default function PetBlowingMachinesPage() {
  return (
    <>
      <PageHeader
        title="PET Blowing Machines"
        description="Our PET blowing systems are engineered for low rejection rates, quick format changes, and stable high-speed operation."
      />

      <section className="section-shell">
        <div className="grid gap-5 md:grid-cols-2">
          {machineProducts.map((product) => (
            <ProductCard
              key={product.slug}
              title={product.name}
              description={product.summary}
              image={product.heroImage}
              highlights={Object.entries(product.technicalSpecs)
                .slice(0, 3)
                .map(([key, value]) => `${key}: ${value}`)}
              href={`/products/${product.slug}`}
              badge="PET Blowing"
            />
          ))}
        </div>
      </section>

      <section className="section-shell mt-12 grid gap-6 lg:grid-cols-2">
        <article className="card-surface p-6">
          <h2 className="font-heading text-2xl font-bold">Technical Specifications Highlights</h2>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            <li>- Output range from 5,400 to 8,500 bottles/hour</li>
            <li>- Servo-driven transfer and synchronized heating</li>
            <li>- Closed-loop control for wall-thickness consistency</li>
            <li>- Energy-efficient architecture with smart diagnostics</li>
          </ul>
        </article>
        <article className="card-surface p-6">
          <h2 className="font-heading text-2xl font-bold">Use Cases</h2>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            <li>- Beverage bottling plants</li>
            <li>- Pharmaceutical PET bottle production</li>
            <li>- Cosmetic packaging lines</li>
            <li>- High-volume FMCG contract manufacturing</li>
          </ul>
        </article>
      </section>
    </>
  );
}
