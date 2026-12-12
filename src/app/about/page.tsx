import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/sections/PageHero";
import AlternatingFeatures from "@/components/sections/AlternatingFeatures";
import PhotoGallery from "@/components/sections/PhotoGallery";
import Testimonials from "@/components/Testimonials";
import { highResPhotos } from "@/content/gallery";
import { ratingShort, ratingLong } from "@/content/reviews";
import { ArrowRight } from "lucide-react";
import { CtaImage } from "@/components/sections/CtaSections";

export const metadata: Metadata = {
  title: "About Visionable Landscaping | Bay Area's Trusted Landscape Team",
  description:
    "Meet the team behind 100+ Bay Area landscape projects. Licensed, insured, and committed to turning your outdoor vision into reality.",
  alternates: {
    canonical: "/about",
  },
};

const pillars = [
  {
    title: "One team, from first sketch to final stone",
    body: "Design, hardscaping, planting, lighting, and irrigation are handled by our own crew. We choose premium materials and sweat the finishing details most builders skip, because those are the details you live with every day.",
    bullets: [
      "One point of contact from estimate to walkthrough",
      "Premium materials from trusted Bay Area suppliers",
    ],
    image: {
      src: "/photos/services/pergola02.webp",
      alt: "Dark louvered pergola casting striped shadows across a paver patio",
    },
  },
  {
    title: "Built to live easy, season after season",
    body: "Climate-appropriate planting, efficient irrigation, and low-maintenance surfaces keep your yard looking its best through a long Bay Area summer. Beautiful landscapes that respect where they sit and hand your weekends back instead of filling them with upkeep.",
    bullets: [
      "Drought-tolerant planting suited to Bay Area soils",
      "Drip irrigation and zoning that cut water waste",
      "Surfaces chosen for how little they ask of you",
    ],
    image: {
      src: "/photos/services/steppers02.webp",
      alt: "Grid of large concrete pavers set in artificial turf under a citrus tree",
    },
  },
  {
    title: "Honest from estimate to the day you move outside",
    body: "Clear timelines and proactive updates from the first walk-through to the last. You sign a fixed-price contract. If the site reveals something we could not see, such as buried concrete, we show you and you approve any change in writing before we do it. We are fully licensed by the CSLB and insured, and your vision drives every decision, so the finished space feels unmistakably yours.",
    bullets: [
      "A fixed-price contract, with changes approved in writing",
      "Daily photo updates while the crew is on site",
      "Written workmanship warranty",
    ],
    image: {
      src: "/photos/services/lighting02.webp",
      alt: "Large-format grey paver patio with a lit stone-veneer planter wall, flagstone steps set in gravel and a river-rock border",
    },
  },
];

const milestones = [
  { year: "2022", label: "Visionable Landscaping LLC formed" },
  { year: "2023", label: "CSLB C-27 license issued (#1101860)" },
  { year: "2026", label: "Techo-Bloc Techo-Pro and NDS certified" },
];

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://visionablelandscaping.com" },
    { "@type": "ListItem", position: 2, name: "About", item: "https://visionablelandscaping.com/about" },
  ],
};

export default function AboutPage() {
  const gallery = highResPhotos.slice(0, 5);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Nav tone="dark" />
      <main id="main-content">
        <PageHero
          eyebrow="The studio"
          title={
            <>
              Turning visions into <em>outdoor reality.</em>
            </>
          }
          lede={`A Fremont-based design-build team with 100+ projects built, rated ${ratingLong}. We take what you envision and make it real.`}
          image={{
            src: "/photos/services/bench03.webp",
            alt: "Curved white seat wall with built-in lights around an artificial turf lawn and stamped concrete patio at dusk",
          }}
          facts={[
            { label: "Projects completed", value: "100+" },
            { label: "Rated", value: ratingShort },
            { label: "Certified", value: "Techo-Pro · NDS" },
            { label: "Licensed & insured", value: "CSLB #1101860" },
          ]}
        />

        <section id="story" className="section-y scroll-mt-24">
          <div className="container-x flex flex-col gap-14 lg:flex-row lg:gap-24">
            <figure className="lg:w-[34%] lg:shrink-0">
              <div className="relative aspect-[4/5] overflow-hidden bg-sand">
                <Image
                  src="/about.jpg"
                  alt="Kun Huang, founder of Visionable Landscaping"
                  fill
                  sizes="(max-width: 1024px) 100vw, 34vw"
                  className="object-cover object-[50%_20%]"
                />
              </div>
              <figcaption className="mt-4">
                <span id="kun-huang" className="block font-heading text-[1.75rem] leading-tight">Kun Huang (Bob)</span>
                <span className="text-[13px] text-muted">Founder and C-27 qualifying individual</span>
              </figcaption>
            </figure>
            <div className="min-w-0 flex-1">
              <p className="eyebrow mb-6">Our story</p>
              <h2 className="t-statement">
                Every homeowner deserves an outdoor space that matches their vision,{" "}
                <em>built by people who care about the craft.</em>
              </h2>
              <div className="mt-12 grid gap-6 text-[16px] leading-relaxed text-muted md:grid-cols-2 md:gap-x-12">
                <p>
                  Visionable Landscaping LLC was founded in 2022 by a team bringing 15+ years of
                  hands-on Bay Area landscaping and hardscaping experience. We&apos;ve completed more
                  than 100 projects across the Bay Area, from full outdoor living spaces in Los Altos,
                  Palo Alto, and Saratoga to backyard remodels in San Jose and our home base of Fremont.
                </p>
                <p>
                  We are a Techo-Bloc certified Techo-Pro contractor and an NDS certified professional
                  drainage contractor, so the pavers and the water management under them are built to
                  the manufacturers&apos; own installation standards.
                </p>
                <p>
                  When you call Visionable, you&apos;re talking to the people who will actually design
                  and build your space.
                </p>
                <p>
                  Our approach is straightforward: listen to your vision, design a space that fits how
                  you live, build it with precision, and stand behind our work. Our own crew builds every
                  project, and you deal with the same people from first visit to final walkthrough.
                </p>
              </div>
              <Link href="/reviews" className="link-line mt-10">
                Read all verified client reviews <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>
            </div>
          </div>
        </section>

        <div className="container-x">
          <div className="flex items-baseline justify-between gap-6 border-t border-ink/15 pt-6">
            <p className="eyebrow">How we work</p>
            <p className="text-[13px] text-muted">The principles behind every project we take on.</p>
          </div>
        </div>
        <AlternatingFeatures features={pillars} />

        <section className="bg-moss py-20 text-ivory sm:py-28 lg:py-32">
          <div className="container-x">
            <p className="eyebrow-dark mb-5">Our journey</p>
            <h2 className="t-h2 mb-14">
              Built <em>steadily.</em>
            </h2>
            <ol className="grid gap-10 sm:grid-cols-3">
              {milestones.map((m) => (
                <li key={m.year} className="border-t border-ivory/20 pt-7">
                  <p className="font-heading text-7xl font-light leading-none text-bronze lg:text-8xl">{m.year}</p>
                  <p className="mt-5 font-heading text-2xl leading-snug">{m.label}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <PhotoGallery
          photos={gallery}
          title="Recent work"
          intro="A cross-section of what the crew has built across the Bay Area."
          action={
            <Link href="/portfolio" className="link-line self-start">
              The full portfolio <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
          }
        />

        <Testimonials />

        <CtaImage
          image={{
            src: "/photos/portfolio/p08.webp",
            alt: "Smooth stucco planter walls with a built-in bench and integrated lighting beside artificial turf",
          }}
          title={
            <>
              Ready to share <em>your vision?</em>
            </>
          }
          text="Free design consultation. No pressure. Just a conversation about what's possible."
        />
      </main>
      <Footer />
    </>
  );
}
