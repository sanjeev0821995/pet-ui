import type { Metadata } from "next";

import { PageHeader } from "@/components/PageHeader";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "PET Bottle Manufacturing",
  description: "PET bottle manufacturing for water, pharmaceutical, cosmetic, and industrial packaging applications.",
  path: "/pet-bottle-manufacturing",
});

const bottleTypes = [
  { title: "Water Bottles", description: "Lightweight and crystal-clear bottles for mineral and packaged drinking water." },
  { title: "Pharma Bottles", description: "Controlled neck finish, tamper-proof closures, and consistent wall integrity." },
  { title: "Cosmetic Bottles", description: "Brand-centric geometry with smooth finish for labels and premium aesthetics." },
  { title: "Edible Oil Bottles", description: "Chemical-resistant PET profiles optimized for logistics and shelf appeal." },
];

const qualitySteps = [
  "Incoming preform inspection",
  "In-process dimensional checks",
  "Leak and pressure testing",
  "Batch traceability and dispatch approval",
];

export default function PetBottleManufacturingPage() {
  return (
    <>
      <PageHeader
        title="PET Bottle Manufacturing"
        description="From preform to finished bottle, we run robust quality-controlled manufacturing for large-scale and premium product lines."
      />

      <section className="section-shell">
        <h2 className="mb-4 font-heading text-3xl font-black">Bottle Types We Produce</h2>
        <div className="grid gap-5 md:grid-cols-2">
          {bottleTypes.map((type) => (
            <article key={type.title} className="card-surface p-6">
              <h3 className="font-heading text-xl font-bold">{type.title}</h3>
              <p className="mt-3 text-sm text-muted">{type.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-shell mt-12 grid gap-6 lg:grid-cols-2">
        <article className="card-surface p-6">
          <h2 className="font-heading text-2xl font-bold">Production Capacity</h2>
          <p className="mt-3 text-sm text-muted">Configured for consistent output from pilot runs to high-volume contracts.</p>
          <div className="mt-5 space-y-4">
            {[
              ["Daily Capacity", 94],
              ["Automated Inspection Coverage", 88],
              ["On-time Dispatch Reliability", 97],
            ].map(([label, progress]) => (
              <div key={label as string}>
                <div className="mb-1 flex justify-between text-xs text-muted">
                  <span>{label as string}</span>
                  <span>{progress as number}%</span>
                </div>
                <div className="h-2 rounded-full bg-line">
                  <div style={{ width: `${progress as number}%` }} className="h-2 rounded-full bg-accent transition-all" />
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className="card-surface p-6">
          <h2 className="font-heading text-2xl font-bold">Quality Control Process</h2>
          <ol className="mt-4 space-y-3">
            {qualitySteps.map((step, index) => (
              <li key={step} className="rounded-lg border border-line/70 px-4 py-3 text-sm text-muted">
                <span className="mr-2 font-semibold text-accent">0{index + 1}</span>
                {step}
              </li>
            ))}
          </ol>
        </article>
      </section>
    </>
  );
}
