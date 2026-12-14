import Image from "next/image";
import Link from "next/link";
import PhoneLink from "@/components/PhoneLink";
import { ArrowRight } from "lucide-react";

export type HeroFact = { label: string; value: string };

interface PageHeroProps {
  eyebrow: string;
  title: React.ReactNode;
  lede: string;
  /** Project photograph. Sub-pages always lead with real work. */
  image: { src: string; alt: string; position?: string };
  facts?: HeroFact[];
  /** Rendered above the eyebrow, e.g. a breadcrumb trail. */
  above?: React.ReactNode;
  /** Short line on the photo naming what it shows. */
  caption?: string;
  priority?: boolean;
  /** Pages that carry their own contact section pass "#contact" so the hero
   *  CTA converts in place. */
  ctaHref?: string;
}

/**
 * Full-bleed photo hero for sub-pages, paired with `<Nav tone="dark" />`.
 * The scrim is darkest where the copy sits (top for the nav, bottom for the
 * headline) and lightest through the middle, so the photograph still reads as
 * a place rather than a colour field.
 */
export default function PageHero({
  eyebrow,
  title,
  lede,
  image,
  facts,
  above,
  caption,
  priority = true,
  ctaHref = "/contact",
}: PageHeroProps) {
  return (
    <section className="relative flex min-h-[640px] flex-col overflow-hidden bg-ink text-ivory lg:min-h-[86svh]">
      <Image
        src={image.src}
        alt={image.alt}
        fill
        priority={priority}
        quality={82}
        sizes="100vw"
        className="object-cover"
        style={{ objectPosition: image.position ?? "50% 55%" }}
      />
      <div aria-hidden="true" className="absolute inset-0 bg-ink/30 sm:hidden" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(19,23,20,0.7)_0%,rgba(19,23,20,0.25)_26%,rgba(19,23,20,0.35)_48%,rgba(19,23,20,0.92)_100%)]"
      />
      <div className="container-x relative flex flex-1 flex-col justify-end pb-12 pt-32 lg:pb-16">
        {above && <div className="mb-6 [&_nav]:mb-0">{above}</div>}
        <p className="eyebrow-dark mb-5">{eyebrow}</p>
        <h1 className="t-h1 max-w-[14ch]">{title}</h1>
        <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="text-[17px] leading-relaxed text-ivory/85 lg:text-lg">{lede}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href={ctaHref} className="btn-bronze">
                Book a design consultation <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>
              <PhoneLink location="page_hero" className="btn-ghost hidden sm:inline-flex">
                Call (510) 755-5616
              </PhoneLink>
            </div>
          </div>
          {caption && <p className="text-xs tracking-[0.06em] text-ivory/75 lg:text-right">{caption}</p>}
        </div>
        {facts && facts.length > 0 && (
          <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
            {facts.map((f) => (
              <div key={f.label} className="border-t border-ivory/25 pt-4">
                <dt className="mb-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-ivory/70">{f.label}</dt>
                <dd className="font-heading text-xl leading-snug lg:text-2xl">{f.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}
