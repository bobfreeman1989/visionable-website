import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { heroBadges } from "@/content/hero";
import { ratingShort } from "@/content/reviews";

/** The first screen is a Palo Alto courtyard at dusk, with the deck and path
 *  lights on. Copy sits on a warm-ink field beside the photo (below it on
 *  phones) instead of on a scrim over it, so nothing dims the lights. The one
 *  authored motion is the photo coming up from dim, like the lights turning
 *  on; everything else is still. */
export default function Hero() {
  return (
    <section className="relative bg-foreground text-white pt-16 lg:min-h-screen lg:grid lg:grid-cols-[minmax(0,11fr)_minmax(0,14fr)] overflow-hidden">
      {/* Photo: right column on desktop, top band on phones. */}
      <div className="relative h-[46svh] min-h-[300px] md:h-[52vh] lg:h-auto lg:order-2 overflow-hidden">
        <div className="absolute inset-0 hero-drift">
          <picture>
            <source srcSet="/hero-dusk.webp" media="(min-width: 768px)" type="image/webp" />
            <img
              src="/hero-dusk-mobile.webp"
              alt="Palo Alto courtyard at dusk: low deck with recessed lights, large stepping pavers in white gravel, and warm light from the house"
              className="hero-lights-on h-full w-full object-cover object-[50%_42%] lg:object-[38%_60%]"
              width={750}
              height={1000}
              fetchPriority="high"
              decoding="async"
            />
          </picture>
        </div>
        {/* The photo melts into the ink field: downward on phones, leftward on
            desktop. The far edge stays untouched. */}
        <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-foreground to-transparent lg:hidden" />
        <div className="absolute inset-y-0 left-0 w-1/4 hidden lg:block bg-gradient-to-r from-foreground to-transparent" />
        <p className="absolute right-4 top-4 lg:top-auto lg:bottom-6 lg:right-6 text-xs tracking-wide text-white/85 [text-shadow:0_1px_8px_rgba(0,0,0,0.6)]">
          Palo Alto · Lit decking and stepping pavers
        </p>
      </div>

      {/* Copy column. */}
      <div className="relative lg:order-1 flex flex-col justify-end px-4 sm:px-6 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-10 -mt-16 lg:mt-0 pb-10 lg:py-16">
        <h1 className="text-white">
          <span className="block text-[clamp(3rem,7vw,6rem)] leading-[0.98] tracking-[-0.02em]">
            We Make It <span className="text-accent">Visionable</span>
          </span>
          <span className="block mt-5 font-normal text-[clamp(1.2rem,2vw,1.6rem)] leading-snug text-white/85 max-w-[30ch] text-balance">
            Bay Area outdoor living, designed and built by one team.
          </span>
        </h1>

        <p className="mt-5 text-white/75 text-base sm:text-lg leading-relaxed max-w-[46ch]">
          See every detail in 3D before we break ground, then our own crew builds it
          on a fixed&#8209;price contract.
          <span className="hidden sm:inline"> Building in Los Altos, Palo Alto, Saratoga and nearby cities.</span>
        </p>

        <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-4">
          <a
            href="#contact"
            className="bg-accent text-foreground px-7 sm:px-8 py-3.5 sm:py-4 rounded-lg text-base sm:text-lg font-semibold whitespace-nowrap transition-[transform,box-shadow] inline-flex items-center justify-center gap-2 hover:shadow-[0_20px_25px_-5px_rgba(232,150,12,0.3)] hover:-translate-y-0.5"
          >
            Share Your Vision
            <ArrowRight className="w-5 h-5" strokeWidth={1.5} />
          </a>
          <a
            href="#portfolio"
            className="hidden sm:block border border-white/30 text-white hover:bg-white/10 px-7 sm:px-8 py-3.5 sm:py-4 rounded-lg text-base sm:text-lg font-semibold whitespace-nowrap transition-colors text-center"
          >
            See 100+ Projects
          </a>
          {/* Phones skip the second button: the before/after projects are the
              very next thing on the scroll, and dropping it keeps the rating
              line on the first screen. */}
        </div>
        {/* Says what the button costs and what happens next. */}
        <p className="mt-3 text-sm text-white/70">
          Free on-site design visit · We reply within 24 hours
        </p>

        {/* Proof, quietly: one rating line and the three credentials. */}
        <div className="mt-6 sm:mt-8 pt-5 border-t border-white/10 flex flex-col gap-2 text-sm text-white/70">
          <p className="flex items-center gap-2">
            <span className="flex gap-0.5" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-accent text-accent" strokeWidth={1} />
              ))}
            </span>
            <Link href="/reviews" className="hover:text-white underline-offset-4 hover:underline transition-colors">
              {ratingShort}
            </Link>
          </p>
          <p className="text-xs leading-relaxed text-white/60 text-pretty">
            {heroBadges.map((badge) => badge.text).join(" · ")}
          </p>
        </div>
      </div>
    </section>
  );
}
