import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export type RelatedCard = {
  href: string;
  title: string;
  blurb: string;
  image: { src: string; alt: string };
  meta?: string;
};

interface RelatedCardsProps {
  cards: RelatedCard[];
  title: string;
  intro?: string;
  columns?: 2 | 3 | 4;
}

/** Cross-links that carry a photograph, so a related service reads as work. */
export default function RelatedCards({ cards, title, intro, columns = 3 }: RelatedCardsProps) {
  if (cards.length === 0) return null;
  const cols = { 2: "sm:grid-cols-2", 3: "sm:grid-cols-2 lg:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" }[columns];
  return (
    <section className="container-x pb-20 sm:pb-28 lg:pb-32">
      <div className="mb-10 flex flex-col gap-3 border-t border-ink/15 pt-6 sm:flex-row sm:items-baseline sm:justify-between">
        <h2 className="eyebrow font-sans">{title}</h2>
        {intro && <p className="max-w-md text-[13px] text-muted sm:text-right">{intro}</p>}
      </div>
      <ul className={`grid gap-12 sm:gap-8 ${cols}`}>
        {cards.map((c) => (
          <li key={c.href}>
            <Link href={c.href} className="group flex flex-col gap-4">
              <div className="relative aspect-[4/3] overflow-hidden bg-sand">
                <Image
                  src={c.image.src}
                  alt={c.image.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                />
              </div>
              {c.meta && <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">{c.meta}</span>}
              <span className="flex items-start justify-between gap-4">
                <span className="font-heading text-[1.75rem] leading-tight">{c.title}</span>
                <ArrowRight className="mt-2 h-5 w-5 shrink-0 text-bronze-ink transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.5} />
              </span>
              <span className="text-[15px] leading-relaxed text-muted">{c.blurb}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
