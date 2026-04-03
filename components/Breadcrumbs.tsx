"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const labelMap: Record<string, string> = {
  about: "About Us",
  "pet-blowing-machines": "PET Blowing Machines",
  "bottle-die-manufacturing": "Bottle Die Manufacturing",
  "pet-bottle-manufacturing": "PET Bottle Manufacturing",
  "machine-parts-store": "Machine Parts Store",
  "custom-bottle-design": "Custom Bottle Design",
  "industries-served": "Industries Served",
  gallery: "Gallery",
  contact: "Contact",
  products: "Products",
};

export function Breadcrumbs() {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);

  if (segments.length === 0) {
    return null;
  }

  return (
    <div className="border-b border-line/50 bg-surface/40">
      <nav className="section-shell py-3 text-xs text-muted" aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link className="hover:text-accent" href="/">
              Home
            </Link>
          </li>
          {segments.map((segment, index) => {
            const href = `/${segments.slice(0, index + 1).join("/")}`;
            const isLast = index === segments.length - 1;
            const display = labelMap[segment] ?? decodeURIComponent(segment).replace(/-/g, " ");
            return (
              <li key={href} className="flex items-center gap-2">
                <span>/</span>
                {isLast ? (
                  <span className="font-semibold text-foreground">{display}</span>
                ) : (
                  <Link className="hover:text-accent" href={href}>
                    {display}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </div>
  );
}
