import type { Metadata } from "next";

import { DesignRequirementForm } from "@/components/DesignRequirementForm";
import { PageHeader } from "@/components/PageHeader";
import { ProductCard } from "@/components/ProductCard";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Custom Bottle Design",
  description: "Design-to-production custom PET bottle solutions for hotels, FMCG brands, and corporate clients.",
  path: "/custom-bottle-design",
});

const customShowcase = [
  {
    title: "Hotel Amenity Collection",
    description: "Elegant low-volume bottles for hospitality toiletries and premium guest experiences.",
    image: "/images/custom-bottle.svg",
  },
  {
    title: "FMCG Energy Drink Profile",
    description: "Ergonomic grip and unique shoulder geometry for shelf differentiation.",
    image: "/images/blowing-machine.svg",
  },
  {
    title: "Corporate Signature Bottle",
    description: "Branded shape language designed for large event and enterprise gifting.",
    image: "/images/machine-grid.svg",
  },
];

export default function CustomBottleDesignPage() {
  return (
    <>
      <PageHeader
        title="Custom Bottle Design"
        description="From concept sketch to production tooling, we engineer custom PET bottles that align with your brand, market, and manufacturing targets."
      />

      <section className="section-shell">
        <h2 className="mb-4 font-heading text-3xl font-black">Past Custom Designs</h2>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {customShowcase.map((item) => (
            <ProductCard key={item.title} title={item.title} description={item.description} image={item.image} badge="Custom Design" />
          ))}
        </div>
      </section>

      <section className="section-shell mt-12 grid gap-6 lg:grid-cols-2">
        <article className="card-surface p-6">
          <p className="text-xs uppercase tracking-[0.2em] text-accent">Industries Served</p>
          <h2 className="mt-2 font-heading text-3xl font-black">Hotels, FMCG, and Corporate Clients</h2>
          <div className="mt-5 flex flex-wrap gap-2">
            {["Hotels", "FMCG Brands", "Pharmaceuticals", "Cosmetics", "Corporate Procurement"].map((industry) => (
              <span key={industry} className="rounded-full border border-line px-3 py-1.5 text-xs text-muted">
                {industry}
              </span>
            ))}
          </div>
          <div className="mt-6 space-y-4">
            {[
              ["Design", "Collaborative sketches, CAD, and ergonomics validation"],
              ["Prototype", "Rapid molds and pilot samples for closure and label checks"],
              ["Production", "Tooling, QC checkpoints, and scale-up execution"],
            ].map(([title, description], index) => (
              <div key={title} className="rounded-xl border border-line/60 p-4">
                <p className="text-xs uppercase tracking-[0.16em] text-accent">Step 0{index + 1}</p>
                <h3 className="font-heading text-xl font-bold">{title}</h3>
                <p className="mt-2 text-sm text-muted">{description}</p>
              </div>
            ))}
          </div>
        </article>

        <DesignRequirementForm />
      </section>
    </>
  );
}
