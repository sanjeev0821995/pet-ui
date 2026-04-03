import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ContactForm } from "@/components/ContactForm";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { buildMetadata } from "@/lib/seo";
import { getProductBySlug, products } from "@/lib/products";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return buildMetadata({
      title: "Product Not Found",
      description: "The requested product was not found.",
      path: `/products/${slug}`,
    });
  }

  return buildMetadata({
    title: product.name,
    description: product.summary,
    path: `/products/${product.slug}`,
  });
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: product.name,
          description: product.summary,
          category: product.category,
          image: [`https://petprecision.example${product.heroImage}`],
          brand: {
            "@type": "Brand",
            name: "PET Precision Engineering",
          },
          offers: {
            "@type": "Offer",
            priceCurrency: "INR",
            price: "0",
            availability: "https://schema.org/InStock",
            url: `https://petprecision.example/products/${product.slug}`,
          },
        }}
      />

      <PageHeader title={product.name} description={product.summary} ctaLabel="Request product quote" />

      <section className="section-shell grid gap-6 lg:grid-cols-2">
        <article className="card-surface p-6">
          <h2 className="font-heading text-2xl font-bold">Technical Specifications</h2>
          <dl className="mt-4 space-y-2 text-sm">
            {Object.entries(product.technicalSpecs).map(([key, value]) => (
              <div key={key} className="flex justify-between gap-4 rounded-lg border border-line/60 px-3 py-2">
                <dt className="text-muted">{key}</dt>
                <dd className="text-right font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
        </article>

        <article className="card-surface p-6">
          <h2 className="font-heading text-2xl font-bold">Use Cases</h2>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            {product.useCases.map((useCase) => (
              <li key={useCase}>- {useCase}</li>
            ))}
          </ul>
        </article>
      </section>

      <section className="section-shell mt-12">
        <ContactForm topic={`Product Inquiry - ${product.name}`} compact />
      </section>
    </>
  );
}
