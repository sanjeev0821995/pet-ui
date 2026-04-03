import type { Metadata } from "next";

import { PageHeader } from "@/components/PageHeader";
import { PartsStoreClient } from "@/components/PartsStoreClient";
import { buildMetadata } from "@/lib/seo";
import { storeParts } from "@/lib/site-data";

export const metadata: Metadata = buildMetadata({
  title: "Machine Parts Store",
  description: "Browse industrial valves, PLC systems, and pneumatic cylinders with fast inquiry-to-quote workflow.",
  path: "/machine-parts-store",
});

export default function MachinePartsStorePage() {
  return (
    <>
      <PageHeader
        title="Machine Parts Store"
        description="Reliable industrial spares for PET lines: valves, PLC systems, and pneumatic cylinders with technical support."
      />

      <section className="section-shell">
        <PartsStoreClient parts={storeParts} />
      </section>
    </>
  );
}
