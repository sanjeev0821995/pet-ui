import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section-shell py-16">
      <div className="card-surface p-8 text-center">
        <p className="text-xs uppercase tracking-[0.2em] text-accent">404</p>
        <h1 className="mt-2 font-heading text-3xl font-black">Page not found</h1>
        <p className="mt-3 text-sm text-muted">The page you are looking for does not exist or has moved.</p>
        <Link href="/" className="mt-5 inline-flex rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white">
          Back to Home
        </Link>
      </div>
    </section>
  );
}
