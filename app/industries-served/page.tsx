import type { Metadata } from "next";

import { CategoryGrid } from "@/components/CategoryGrid";
import { PageHeader } from "@/components/PageHeader";
import { buildMetadata } from "@/lib/seo";
import { industryCards } from "@/lib/site-data";

export const metadata: Metadata = buildMetadata({
  title: "Industries Served",
  description: "Discover the industries we support with PET machinery, bottle tooling, and packaging manufacturing expertise.",
  path: "/industries-served",
});

export default function IndustriesServedPage() {
  return (
    <>
      <PageHeader
        title="Industries Served"
        description="Our engineering platform supports diverse sectors with tailored packaging systems and responsive technical partnership."
      />

      <section className="section-shell">
        <CategoryGrid items={industryCards} />
      </section>
    </>
  );
}
