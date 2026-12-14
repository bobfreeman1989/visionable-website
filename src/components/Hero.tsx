import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import PhoneLink from "@/components/PhoneLink";
import { heroBadges } from "@/content/hero";
import { ratingShort } from "@/content/reviews";

/** The first screen is a Palo Alto courtyard at dusk, deck and path lights on,
 *  full bleed. The scrim darkens only the top (nav) and the bottom (copy), so
 *  the lights in the middle of the frame stay untouched. The one authored
 *  motion is the photo coming up from dim, like the lights turning on. */
export default function Hero() {
  return (
    <section className="relative flex min-h-[720px] flex-col overflow-hidden bg-ink text-ivory lg:min-h-[100svh]">
      <div className="absolute inset-0 hero-drift">
        <picture>
          <source srcSet="/hero-dusk.webp" media="(min-width: 768px)" type="image/webp" />
          <img
            src="/hero-dusk-mobile.webp"
            alt="Palo Alto courtyard at dusk: low deck with recessed lights, large stepping pavers in white gravel, and warm light from the house"
            className="hero-lights-on h-full w-full object-cover object-[35%_50%] md:object-[50%_60%]"
            width={750}
            height={1000}
            fetchPriority="high"
            decoding="async"
          />
        </picture>
      </div>
      <div aria-hidden="true" className="absolute inset-0 bg-ink/30 sm:hidden" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(19,23,20,0.62)_0%,rgba(19,23,20,0.08)_22%,rgba(19,23,20,0.12)_45%,rgba(19,23,20,0.9)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(19,23,20,0.55)_0%,rgba(19,23,20,0.2)_45%,rgba(19,23,20,0)_70%)] md:block"
      />

      <div className="container-x relative flex flex-1 flex-col justify-end pb-10 pt-32 lg:pb-14">
        <h1>
          <span className="eyebrow-dark mb-6 block font-sans">
            Bay Area outdoor living, designed and built by one team
          </span>{" "}
          <span className="t-display block max-w-[11ch]">
            See it before <em>it&rsquo;s real.</em>
          </span>
        </h1>
        <div className="mt-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="text-[17px] leading-relaxed text-ivory/85 lg:text-lg">
              Gardens and outdoor rooms for Los Altos, Palo Alto, Saratoga and nearby cities. Every
              detail drawn in 3D first, then built by our own crew on a fixed&#8209;price contract.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className="btn-bronze">
                Book a design consultation <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>
              <Link href="/portfolio" className="btn-ghost hidden sm:inline-flex">
                View the work
              </Link>
            </div>
            <p className="mt-4 text-[13px] text-ivory/70">Free on-site design visit · We reply within 24 hours</p>
          </div>
          <p className="text-xs tracking-[0.06em] text-ivory/75 lg:text-right">
            Palo Alto — lit decking and stepping pavers, at dusk
          </p>
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-ivory/20 pt-5 text-xs tracking-[0.06em] text-ivory/75 sm:flex-row sm:justify-between">
          <Link href="/reviews" className="inline-flex items-center gap-2.5 hover:text-ivory">
            <span className="flex gap-0.5 text-bronze" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="h-3 w-3 fill-current" strokeWidth={1} />
              ))}
            </span>
            {ratingShort}
          </Link>
          <span>{heroBadges.map((b) => b.text).join(" · ")}</span>
        </div>
        <PhoneLink location="hero" className="sr-only">
          Call (510) 755-5616
        </PhoneLink>
      </div>
    </section>
  );
}
