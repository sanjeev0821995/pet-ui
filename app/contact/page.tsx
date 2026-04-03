import type { Metadata } from "next";

import { ContactForm } from "@/components/ContactForm";
import { PageHeader } from "@/components/PageHeader";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Contact Us",
  description: "Connect with our engineering team for machine quotes, custom bottle projects, and technical consultations.",
  path: "/contact",
});

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ topic?: string; items?: string }>;
}) {
  const params = await searchParams;

  const topic = params.topic
    ? `${params.topic}${params.items ? ` - Items: ${params.items}` : ""}`
    : "General Inquiry";

  return (
    <>
      <PageHeader
        title="Contact Us"
        description="Share your requirement and our sales + engineering team will propose the right machine, die, or production plan."
      />

      <section className="section-shell grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <article className="card-surface space-y-4 p-6">
          <h2 className="font-heading text-2xl font-bold">Get in touch</h2>
          <p className="text-sm text-muted">
            Phone: +91 98765 43210
            <br />
            Email: sales@petprecision.in
            <br />
            Address: Sector 7, Industrial Estate, Ahmedabad, Gujarat, India
          </p>
          <a
            className="inline-flex rounded-lg bg-green-500 px-4 py-2 text-sm font-semibold text-white"
            href="https://wa.me/919876543210?text=Hello%20PET%20Precision%2C%20I%20need%20details%20for%20my%20project."
            target="_blank"
            rel="noreferrer"
          >
            Chat on WhatsApp
          </a>

          <div className="overflow-hidden rounded-xl border border-line">
            <iframe
              title="Manufacturing company location"
              src="https://www.google.com/maps?q=Ahmedabad+Gujarat+India&output=embed"
              className="h-72 w-full"
              loading="lazy"
            />
          </div>
        </article>

        <ContactForm topic={topic} />
      </section>
    </>
  );
}
