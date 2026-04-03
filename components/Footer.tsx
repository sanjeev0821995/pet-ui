import Link from "next/link";

import { navItems, serviceLinks } from "@/lib/site-data";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-line bg-surface/60">
      <div className="section-shell grid gap-10 py-12 md:grid-cols-3">
        <div>
          <h3 className="font-heading text-lg font-bold">PET Precision Engineering</h3>
          <p className="mt-3 max-w-sm text-sm text-muted">
            Precision engineering for PET packaging solutions, from machines and die tooling to design and industrial parts.
          </p>
          <p className="mt-5 text-sm text-muted">
            Phone: +91 98765 43210
            <br />
            Email: sales@petprecision.in
            <br />
            Address: Sector 7, Industrial Estate, Ahmedabad, Gujarat, India
          </p>
        </div>

        <div>
          <h3 className="font-heading text-sm font-bold uppercase tracking-[0.2em] text-muted">Quick Links</h3>
          <ul className="mt-4 space-y-2">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm text-foreground transition hover:text-accent">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-heading text-sm font-bold uppercase tracking-[0.2em] text-muted">Core Solutions</h3>
          <ul className="mt-4 space-y-2">
            {serviceLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm text-foreground transition hover:text-accent">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-line/70 py-4">
        <p className="section-shell text-xs text-muted">
          (c) {new Date().getFullYear()} PET Precision Engineering. Built for conversion-focused industrial growth.
        </p>
      </div>
    </footer>
  );
}
