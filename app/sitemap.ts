import type { MetadataRoute } from "next";

import { products } from "@/lib/products";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://petprecision.example";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/pet-blowing-machines",
    "/bottle-die-manufacturing",
    "/pet-bottle-manufacturing",
    "/machine-parts-store",
    "/custom-bottle-design",
    "/industries-served",
    "/gallery",
    "/contact",
  ];

  const now = new Date();

  return [
    ...staticRoutes.map((route) => ({
      url: `${baseUrl}${route}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: route === "" ? 1 : 0.8,
    })),
    ...products.map((product) => ({
      url: `${baseUrl}/products/${product.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
