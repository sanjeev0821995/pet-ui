"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { navItems, serviceLinks } from "@/lib/site-data";
import { ThemeToggle } from "@/components/ThemeToggle";

const productLinks = [
  { label: "All Product Models", href: "/pet-blowing-machines" },
  { label: "Machine Parts Store", href: "/machine-parts-store" },
  { label: "Custom Bottle Programs", href: "/custom-bottle-design" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-background/90 backdrop-blur-lg">
      <div className="section-shell flex h-18 items-center justify-between gap-6 py-3">
        <Link href="/" className="flex items-center gap-2">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-accent font-heading text-sm font-bold text-white">
            PE
          </span>
          <div>
            <p className="font-heading text-sm font-bold tracking-wide text-foreground sm:text-base">PET Precision</p>
            <p className="text-[10px] uppercase tracking-[0.22em] text-muted sm:text-xs">Engineering Works</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition hover:text-accent ${active ? "text-accent" : "text-foreground"}`}
              >
                {item.label}
              </Link>
            );
          })}

          <div className="group relative">
            <button className="text-sm font-medium text-foreground transition group-hover:text-accent">Solutions</button>
            <div className="pointer-events-none absolute left-0 top-7 w-64 rounded-xl border border-line bg-surface p-2 opacity-0 shadow-xl transition duration-200 group-hover:pointer-events-auto group-hover:opacity-100">
              {serviceLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block rounded-lg px-3 py-2 text-sm text-foreground transition hover:bg-surface-soft hover:text-accent"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="group relative">
            <button className="text-sm font-medium text-foreground transition group-hover:text-accent">Products</button>
            <div className="pointer-events-none absolute left-0 top-7 w-64 rounded-xl border border-line bg-surface p-2 opacity-0 shadow-xl transition duration-200 group-hover:pointer-events-auto group-hover:opacity-100">
              {productLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block rounded-lg px-3 py-2 text-sm text-foreground transition hover:bg-surface-soft hover:text-accent"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <ThemeToggle />
        </nav>

        <button
          type="button"
          className="rounded-lg border border-line px-3 py-2 text-xs font-semibold text-foreground lg:hidden"
          onClick={() => setMobileOpen((current) => !current)}
          aria-label="Toggle mobile navigation"
        >
          Menu
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-line bg-surface/95 p-4 lg:hidden">
          <div className="flex flex-col gap-1">
            {[...navItems, ...serviceLinks].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-2 text-sm text-foreground transition hover:bg-surface-soft hover:text-accent"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="mt-3">
            <ThemeToggle />
          </div>
        </div>
      )}
    </header>
  );
}
