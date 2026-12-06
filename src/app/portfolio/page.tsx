import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, ArrowRight, MapPin } from "lucide-react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import PageHero from "@/components/sections/PageHero";
import BeforeAfter from "@/components/BeforeAfter";
import ContactCTA from "@/components/ContactCTA";
import {
  PortfolioDetailsGrid,
  PortfolioFeaturedGrid,
} from "@/components/portfolio/PortfolioCatalog";
import { portfolioProjects, highResPhotos, heroForService } from "@/content/gallery";
import { caseStudies } from "@/content/case-studies";
import { areas } from "@/lib/areas";
import { services } from "@/lib/services";
import { ratingShort } from "@/content/reviews";

const BASE_URL = "https://visionablelandscaping.com";

export const metadata: Metadata = {
  title: "Backyard & Landscaping Portfolio | Bay Area | Visionable",
  description:
    "Real Bay Area outdoor living projects built by Visionable: paver patios, pergolas, outdoor kitchens, retaining walls, turf and complete yard remodels.",
  openGraph: {
    title: "Backyard & Landscaping Portfolio | Bay Area | Visionable",
    description:
      "Paver patios, turf, pergolas, outdoor kitchens and complete backyard remodels — real projects across the Bay Area.",
    url: `${BASE_URL}/portfolio`,
    images: [{ url: portfolioProjects[0].src }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Backyard & Landscaping Portfolio | Bay Area | Visionable",
    description:
      "Real Bay Area backyard projects — pavers, turf, pergolas, outdoor kitchens and full remodels.",
    images: [portfolioProjects[0].src],
  },
  alternates: { canonical: "/portfolio" },
};

/**
 * The gallery is the point of this page, so every photograph is declared as an
 * ImageObject rather than left as bare <img> markup. `contentUrl` and a real
 * `caption` make the image details explicit and machine-readable.
 */
const galleryPhotos = [
  ...portfolioProjects.map((p) => ({
    src: p.src,
    caption: `${p.caption} — ${p.location}, CA`,
    alt: p.alt,
  })),
  ...[...highResPhotos].map((p) => ({
    src: p.src,
    caption: p.caption,
    alt: p.alt,
  })),
];

const imageGallerySchema = {
  "@context": "https://schema.org",
  "@type": "ImageGallery",
  "@id": `${BASE_URL}/portfolio#gallery`,
  url: `${BASE_URL}/portfolio`,
  name: "Visionable Landscaping project portfolio",
  description:
    "Completed landscape design-build projects across the Bay Area.",
  about: { "@id": `${BASE_URL}/#business` },
  associatedMedia: galleryPhotos.map((p) => ({
    "@type": "ImageObject",
    contentUrl: `${BASE_URL}${p.src}`,
    caption: p.caption,
    creditText: "Visionable Landscaping",
    creator: { "@id": `${BASE_URL}/#business` },
  })),
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
    { "@type": "ListItem", position: 2, name: "Portfolio", item: `${BASE_URL}/portfolio` },
  ],
};

export default function PortfolioPage() {
  const heroPhoto = heroForService("complete-backyard-remodel");
  const detailPhotos = highResPhotos;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(imageGallerySchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Nav />
      <main id="main-content" className="pt-16">
        <PageHero
          eyebrow="Completed projects across the Bay Area"
          title="100+ Bay Area yards, built and photographed"
          lede="Every photograph below is a yard we designed and built with our own crew — no stock imagery. Locations are the real ones."
          image={{ src: heroPhoto.src, alt: heroPhoto.alt }}
          ctaHref="#contact"
          above={
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-1.5 text-sm text-green-100/80 mb-5"
            >
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span className="text-white font-medium">Portfolio</span>
            </nav>
          }
          facts={[
            { label: "Projects built", value: "100+" },
            { label: "Area", value: "Bay Area" },
            { label: "Rated", value: ratingShort },
            { label: "Built by", value: "Our own crew" },
          ]}
        />

        {/* Editorial context: gives both homeowners and crawlers clear narrative
            grounding for the gallery below. */}
        <section className="py-12 md:py-14 bg-surface border-b border-stone-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] items-start">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary mb-3">
                  Design-build archive
                </p>
                <h2 className="text-3xl md:text-4xl text-stone-900 leading-[1.15]">
                  How these yards came together
                </h2>
              </div>
              <div className="space-y-4 text-stone-600 leading-relaxed max-w-2xl">
                <p>
                  Every project in this portfolio started the same way: a free site walk in the
                  South Bay or Peninsula, followed by a 3D design phase so the homeowner could see
                  the patios, grade changes, shade structures and evening lighting before a single
                  shovel hit the ground.
                </p>
                <p>
                  Because our own crew builds the work under California C-27 license #1101860 —
                  and holds Techo-Pro paving and NDS drainage certifications — the base prep,
                  drainage slopes and finish stonework match what was drawn. Browse completed
                  hardscaping, outdoor living rooms and low-maintenance planting builds below,
                  then compare full before-and-after transformations from Los Altos and San Jose.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* In-depth project case studies */}
        <section className="py-14 md:py-16 bg-background border-b border-stone-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-9 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary mb-2">
                  In-depth case studies
                </p>
                <h2 className="text-3xl md:text-4xl text-stone-900">
                  Full project breakdowns
                </h2>
              </div>
              <p className="text-stone-600 max-w-md text-sm sm:text-base">
                Brief, material details, and six photographs per build.
              </p>
            </div>

            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {caseStudies.map((cs) => (
                <li
                  key={cs.slug}
                  className="group relative overflow-hidden rounded-2xl border border-stone-200 bg-white transition-[transform,box-shadow,border-color] hover:-translate-y-1 hover:shadow-lg hover:border-primary/30"
                >
                  <span
                    aria-hidden="true"
                    className="block h-0.5 w-full bg-primary origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
                  />
                  <Link href={`/portfolio/${cs.slug}`} className="block h-full">
                    <div className="relative aspect-[4/3] overflow-hidden bg-stone-100">
                      <Image
                        src={cs.heroImage.src}
                        alt={cs.heroImage.alt}
                        fill
                        quality={78}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-6">
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary mb-1.5">
                        {cs.category} · 6 photos · Case study
                      </p>
                      <h3 className="text-xl text-stone-900 mb-2 group-hover:text-primary transition-colors">
                        {cs.shortTitle}
                      </h3>
                      <p className="text-sm text-stone-600 line-clamp-2 mb-4">
                        {cs.summary}
                      </p>
                      <div className="flex items-center justify-between pt-2 border-t border-stone-100 text-sm">
                        <span className="inline-flex items-center gap-1 text-stone-500">
                          <MapPin className="w-3.5 h-3.5" strokeWidth={1.5} />
                          {cs.location}
                        </span>
                        <span className="inline-flex items-center gap-1 font-semibold text-primary">
                          Read case study
                          <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                        </span>
                      </div>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <PortfolioFeaturedGrid projects={portfolioProjects} />

        <BeforeAfter />

        {/* Detail shots — the catalogue beyond the twelve headline projects */}
        <PortfolioDetailsGrid details={detailPhotos} />

        {/* Cross-links: the reason this page earns its place in the site graph */}
        <section className="py-14 md:py-16 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl text-stone-900 mb-3">Browse by service</h2>
            <p className="text-stone-600 max-w-2xl mb-8">
              Each service page carries its own gallery, pricing context and the questions
              homeowners ask most about that specific build.
            </p>
            <div className="flex flex-wrap gap-2.5 mb-12">
              {services.map((service) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="bg-white border border-stone-200 rounded-full px-4 py-2 text-sm text-stone-700 hover:text-primary hover:border-primary/40 transition-colors"
                >
                  {service.title}
                </Link>
              ))}
            </div>

            <h2 className="text-3xl md:text-4xl text-stone-900 mb-3">Browse by city</h2>
            <p className="text-stone-600 max-w-2xl mb-8">
              We build across Los Altos, Palo Alto, Saratoga, Los Gatos, Cupertino, Mountain View, Sunnyvale, San Jose, San Carlos, Fremont and beyond.
              Pick a city for local work, permitting notes and nearby builds.
            </p>
            <div className="flex flex-wrap gap-2.5">
              {areas.map((area) => (
                <Link
                  key={area.slug}
                  href={`/areas/${area.slug}`}
                  className="bg-white border border-stone-200 rounded-full px-4 py-2 text-sm text-stone-700 hover:text-primary hover:border-primary/40 transition-colors inline-flex items-center gap-1.5"
                >
                  Landscaping in {area.name}
                  <ArrowRight className="w-3 h-3" strokeWidth={1.5} />
                </Link>
              ))}
            </div>
          </div>
        </section>


        <ContactCTA
          title="Start your project"
          subtitle="Tell us about the space. The design consultation is free, and in the paid design phase you see the yard in 3D before anything is built."
        />
      </main>
      <Footer />
    </>
  );
}
