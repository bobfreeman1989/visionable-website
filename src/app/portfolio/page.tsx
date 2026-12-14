import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import BeforeAfter from "@/components/BeforeAfter";
import {
  PortfolioDetailsGrid,
  PortfolioFeaturedGrid,
} from "@/components/portfolio/PortfolioCatalog";
import { portfolioProjects, highResPhotos, heroForService } from "@/content/gallery";
import { caseStudies } from "@/content/case-studies";
import { areas } from "@/lib/areas";
import { services } from "@/lib/services";
import { ratingShort } from "@/content/reviews";
import PageHeader from "@/components/sections/PageHeader";
import { CtaImage, SectionHead } from "@/components/sections/CtaSections";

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
  const detailPhotos = highResPhotos;
  const [featured, ...others] = caseStudies;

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
      <main id="main-content">
        <PageHeader
          eyebrow="Portfolio"
          crumbs={[{ label: "Home", href: "/" }, { label: "Portfolio" }]}
          title={
            <>
              100+ Bay Area yards, <em>built&nbsp;and photographed.</em>
            </>
          }
          lede={
            <>
              Every photograph here is a yard we designed and built with our own crew — no stock
              imagery, and the locations are the real ones.
              <span className="mt-4 block text-[13px] tracking-[0.04em]">{ratingShort}</span>
            </>
          }
        />

        {featured && (
          <section className="container-x pb-20 lg:pb-32">
            <Link href={`/portfolio/${featured.slug}`} className="group flex flex-col gap-10 lg:flex-row lg:gap-16">
              <div className="relative aspect-[4/3] overflow-hidden bg-sand lg:aspect-auto lg:min-h-[680px] lg:basis-[64%]">
                <Image
                  src={featured.heroImage.src}
                  alt={featured.heroImage.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 64vw"
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                />
              </div>
              <div className="flex flex-col justify-between gap-10 lg:basis-[36%]">
                <div>
                  <p className="eyebrow mb-5">Featured · {featured.category}</p>
                  <h2 className="t-h3">{featured.title}</h2>
                  <p className="mt-6 text-[15px] leading-relaxed text-muted">{featured.summary}</p>
                </div>
                <div>
                  <ul className="border-t border-ink/15 text-[15px]">
                    {featured.craftDetails.slice(0, 3).map((d) => (
                      <li key={d} className="border-b border-ink/15 py-3.5">
                        {d}
                      </li>
                    ))}
                  </ul>
                  <span className="link-line mt-8">
                    Read the case study <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                  </span>
                </div>
              </div>
            </Link>
          </section>
        )}

        <section className="bg-sand">
          <div className="container-x flex flex-col gap-10 py-16 sm:py-20 lg:flex-row lg:gap-20 lg:py-24">
            <div className="lg:w-[34%] lg:shrink-0">
              <p className="eyebrow mb-5">Design-build archive</p>
              <h2 className="t-h3">
                How these yards <em>came together.</em>
              </h2>
            </div>
            <div className="min-w-0 max-w-[68ch] flex-1 space-y-5 text-[16px] leading-relaxed text-muted">
              <p>
                Every project in this portfolio started the same way: a free site walk, followed by
                a 3D design phase so the homeowner could see the patios, grade changes, shade
                structures and evening lighting before a single shovel hit the ground.
              </p>
              <p>
                Because our own crew builds the work under California C-27 license #1101860 — and
                holds Techo-Pro paving and NDS drainage certifications — the base prep, drainage
                slopes and finish stonework match what was drawn. Read the full breakdowns below,
                then compare before-and-after transformations from Los Altos and San Jose.
              </p>
            </div>
          </div>
        </section>

        <section className="container-x pb-20 pt-16 sm:pt-20 lg:pb-32 lg:pt-24">
          <SectionHead
            eyebrow="Case studies"
            title={
              <>
                Full project <em>breakdowns.</em>
              </>
            }
            note="The brief, the material decisions and a full photo walkthrough of each build."
          />
          <ul className="grid gap-x-12 gap-y-16 md:grid-cols-2 lg:gap-y-24">
            {others.map((cs, i) => (
              <li key={cs.slug} className={i % 2 === 1 ? "md:pt-36" : ""}>
                <Link href={`/portfolio/${cs.slug}`} className="group flex flex-col gap-4">
                  <div className={`relative overflow-hidden bg-sand ${i % 3 === 0 ? "aspect-[4/5]" : "aspect-[5/4]"}`}>
                    <Image
                      src={cs.heroImage.src}
                      alt={cs.heroImage.alt}
                      fill
                      quality={78}
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    />
                  </div>
                  <span className="flex justify-between gap-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                    <span>{String(i + 2).padStart(2, "0")}</span>
                    <span>
                      {cs.location} · {cs.category}
                    </span>
                  </span>
                  <h3 className="font-heading text-[2rem] font-normal leading-[1.1]">{cs.shortTitle}</h3>
                  <p className="line-clamp-3 max-w-[56ch] text-[15px] leading-relaxed text-muted">{cs.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <BeforeAfter />

        <PortfolioFeaturedGrid projects={portfolioProjects} />

        <PortfolioDetailsGrid details={detailPhotos} />

        <section className="section-y">
          <div className="container-x grid gap-14 lg:grid-cols-2 lg:gap-20">
            <div>
              <p className="eyebrow mb-5">Browse by service</p>
              <ul className="border-t border-ink/15">
                {services.map((service) => (
                  <li key={service.slug} className="border-b border-ink/15">
                    <Link href={`/services/${service.slug}`} className="group flex min-h-[44px] items-center justify-between gap-4 py-3.5">
                      <span className="font-heading text-[1.5rem] leading-tight">{service.title}</span>
                      <ArrowRight className="h-4 w-4 text-bronze-ink transition-transform group-hover:translate-x-1" strokeWidth={1.5} />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow mb-5">Browse by city</p>
              <ul className="border-t border-ink/15">
                {areas.map((area) => (
                  <li key={area.slug} className="border-b border-ink/15">
                    <Link href={`/areas/${area.slug}`} className="group flex min-h-[44px] items-center justify-between gap-4 py-3.5">
                      <span className="font-heading text-[1.5rem] leading-tight">Landscaping in {area.name}</span>
                      <ArrowRight className="h-4 w-4 text-bronze-ink transition-transform group-hover:translate-x-1" strokeWidth={1.5} />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <CtaImage
          image={{
            src: "/photos/services/pergola03.webp",
            alt: "Dark louvered pergola lounge on a deck framed by turf",
          }}
          eyebrow="Your project"
          title={
            <>
              Imagine <em>your own.</em>
            </>
          }
          text="Tell us about the space. The design consultation is free, and in the paid design phase you see the yard in 3D before anything is built."
        />
      </main>
      <Footer />
    </>
  );
}
