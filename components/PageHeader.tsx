import Link from "next/link";

export function PageHeader({
  title,
  description,
  ctaHref = "/contact",
  ctaLabel = "Request consultation",
}: {
  title: string;
  description: string;
  ctaHref?: string;
  ctaLabel?: string;
}) {
  return (
    <section className="section-shell py-12 sm:py-14">
      <p className="text-xs uppercase tracking-[0.22em] text-accent">Precision Manufacturing Unit</p>
      <div className="mt-3 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="font-heading text-3xl font-black sm:text-4xl">{title}</h1>
          <p className="mt-4 max-w-3xl text-base text-muted">{description}</p>
        </div>
        <Link
          href={ctaHref}
          className="w-fit rounded-xl border border-line bg-surface px-5 py-3 text-sm font-bold transition hover:border-accent"
        >
          {ctaLabel}
        </Link>
      </div>
    </section>
  );
}
