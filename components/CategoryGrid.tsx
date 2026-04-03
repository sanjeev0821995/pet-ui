import { Reveal } from "@/components/Reveal";

type Category = {
  title: string;
  subtitle?: string;
  description: string;
};

export function CategoryGrid({ items }: { items: Category[] }) {
  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {items.map((item, index) => (
        <Reveal key={item.title} delay={index * 0.05}>
          <article className="card-surface h-full p-6 transition hover:border-accent/50">
            <h3 className="font-heading text-xl font-bold">{item.title}</h3>
            {item.subtitle ? <p className="mt-1 text-xs uppercase tracking-[0.18em] text-accent">{item.subtitle}</p> : null}
            <p className="mt-4 text-sm text-muted">{item.description}</p>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
