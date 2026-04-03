import type { Metadata } from "next";

import { GalleryLightbox } from "@/components/GalleryLightbox";
import { PageHeader } from "@/components/PageHeader";
import { buildMetadata } from "@/lib/seo";
import { galleryItems } from "@/lib/site-data";

export const metadata: Metadata = buildMetadata({
  title: "Gallery & Projects",
  description: "Explore project visuals from our machines, factory floor, custom bottle programs, and engineering deployments.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        title="Gallery / Projects"
        description="A visual walkthrough of machinery deployments, factory operations, and custom design outcomes."
      />

      <section className="section-shell">
        <GalleryLightbox items={galleryItems} />
      </section>

      <section className="section-shell mt-12">
        <div className="card-surface overflow-hidden p-0">
          <iframe
            className="aspect-video w-full"
            src="https://www.youtube.com/embed/8fB0JQd5R4U"
            title="Factory and machine operations video"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
          <div className="p-5">
            <h2 className="font-heading text-xl font-bold">Factory Operations Video</h2>
            <p className="mt-2 text-sm text-muted">Machine commissioning and production highlights from live industrial projects.</p>
          </div>
        </div>
      </section>
    </>
  );
}
