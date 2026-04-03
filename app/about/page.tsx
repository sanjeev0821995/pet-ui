import type { Metadata } from "next";

import { CategoryGrid } from "@/components/CategoryGrid";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About Us",
  description: "Learn about our journey, mission, quality systems, and precision manufacturing capabilities.",
  path: "/about",
});

const capabilityItems = [
  {
    title: "CNC Toolroom",
    subtitle: "High precision",
    description: "5-axis CNC machining for die tooling, neck finish geometry, and mold inserts.",
  },
  {
    title: "Automation Lab",
    subtitle: "Smart controls",
    description: "PLC, HMI, and sensor integration for stable output and reduced line downtime.",
  },
  {
    title: "In-house QA",
    subtitle: "Certified checks",
    description: "Dimensional, pressure, and leak tests aligned with international quality protocols.",
  },
];

const certifications = ["ISO 9001:2015", "CE compliant machine systems", "RoHS-ready electrical assemblies", "6S shop-floor standards"];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About Us"
        description="From a tooling workshop to a full-stack PET engineering partner, our team builds reliable packaging infrastructure for high-growth manufacturers."
      />

      <section className="section-shell grid gap-6 lg:grid-cols-2">
        <Reveal>
          <article className="card-surface p-6">
            <h2 className="font-heading text-2xl font-bold">Company History</h2>
            <p className="mt-3 text-sm text-muted">
              Started in 2008 as a die-focused unit, we expanded into PET blowing machines, full bottle production, and industrial parts to provide
              one accountable partner for packaging lines.
            </p>
          </article>
        </Reveal>

        <Reveal delay={0.08}>
          <article className="card-surface p-6">
            <h2 className="font-heading text-2xl font-bold">Vision & Mission</h2>
            <p className="mt-3 text-sm text-muted">
              We aim to make PET packaging manufacturing more precise, efficient, and brand-ready through engineering discipline and long-term client
              partnerships.
            </p>
          </article>
        </Reveal>
      </section>

      <section className="section-shell mt-12">
        <h2 className="mb-5 font-heading text-3xl font-black">Manufacturing Capabilities</h2>
        <CategoryGrid items={capabilityItems} />
      </section>

      <section className="section-shell mt-12 mb-8">
        <div className="card-surface p-6">
          <h2 className="font-heading text-3xl font-black">Certifications & Quality Assurance</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {certifications.map((certification) => (
              <li key={certification} className="rounded-lg border border-line/70 px-4 py-3 text-sm text-muted">
                {certification}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
