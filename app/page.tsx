import Link from "next/link";

import { CategoryGrid } from "@/components/CategoryGrid";
import { HeroSection } from "@/components/HeroSection";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { StatsCounter } from "@/components/StatsCounter";
import { TestimonialSlider } from "@/components/TestimonialSlider";
import { industryCards, homepageStats, serviceOverview, testimonials } from "@/lib/site-data";

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "PET Precision Engineering",
          url: "https://petprecision.example",
          email: "sales@petprecision.in",
          telephone: "+91-98765-43210",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Ahmedabad",
            addressCountry: "IN",
          },
          makesOffer: serviceOverview.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.title,
            },
          })),
        }}
      />

      <HeroSection />
      <StatsCounter stats={homepageStats} />

      <section className="section-shell mt-16">
        <Reveal>
          <div className="mb-7 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-accent">Our Capabilities</p>
              <h2 className="font-heading text-3xl font-black">Integrated PET Packaging Services</h2>
            </div>
          </div>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {serviceOverview.map((service, index) => (
            <Reveal key={service.title} delay={index * 0.06}>
              <article className="card-surface p-6 transition hover:border-accent/60">
                <h3 className="font-heading text-xl font-bold">{service.title}</h3>
                <p className="mt-3 text-sm text-muted">{service.description}</p>
                <Link href={service.href} className="mt-4 inline-flex text-sm font-semibold text-accent">
                  Explore service ->
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section-shell mt-16 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-accent">Industries</p>
          <h2 className="mt-2 font-heading text-3xl font-black">Engineered for Demanding Sectors</h2>
          <p className="mt-3 mb-6 max-w-3xl text-sm text-muted">
            Our machinery, tooling, and packaging solutions are designed to meet strict quality benchmarks across hospitality, FMCG, pharma,
            cosmetics, and industrial distribution.
          </p>
          <CategoryGrid items={industryCards} />
        </div>
        <div className="self-end">
          <TestimonialSlider items={testimonials} />
        </div>
      </section>

      <section className="section-shell mt-16 mb-8">
        <div className="card-surface flex flex-col gap-6 p-7 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-accent">Ready to Scale Production?</p>
            <h2 className="mt-1 font-heading text-2xl font-black sm:text-3xl">Talk to our engineering team today.</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" className="rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white">
              Get Quote
            </Link>
            <Link href="/gallery" className="rounded-lg border border-line px-4 py-2 text-sm font-semibold">
              View Projects
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
