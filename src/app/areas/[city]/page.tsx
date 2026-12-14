import { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { areas, getAreaBySlug, faqsForCity } from "@/lib/areas";
import { services } from "@/lib/services";
import { photosForArea, portfolioProjects } from "@/content/gallery";
import { caseStudiesForArea } from "@/content/case-studies";
import PageHero from "@/components/sections/PageHero";
import PhotoGallery from "@/components/sections/PhotoGallery";
import Accordion from "@/components/sections/Accordion";
import Testimonials from "@/components/Testimonials";
import ContactCTA from "@/components/ContactCTA";
import { SectionHead } from "@/components/sections/CtaSections";

const BASE_URL = "https://visionablelandscaping.com";

export function generateStaticParams() {
  return areas.map((area) => ({ city: area.slug }));
}

export function generateMetadata({ params }: { params: { city: string } }): Metadata {
  const city = getAreaBySlug(params.city);
  if (!city) return {};

  const photo = photosForArea(city.slug, areas.map((a) => a.slug), 1)[0];

  return {
    title: city.metaTitle,
    description: city.metaDescription,
    openGraph: {
      title: city.metaTitle,
      description: city.metaDescription,
      url: `${BASE_URL}/areas/${city.slug}`,
      images: [{ url: photo.src }],
    },
    // Without this the root layout's generic card text is what gets shared,
    // so every city URL previews identically on X.
    twitter: {
      card: "summary_large_image",
      title: city.metaTitle,
      description: city.metaDescription,
      images: [photo.src],
    },
    alternates: {
      canonical: `/areas/${city.slug}`,
    },
  };
}

export default function CityPage({ params }: { params: { city: string } }) {
  const city = getAreaBySlug(params.city);
  if (!city) {
    notFound();
    return null;
  }

  const allSlugs = areas.map((a) => a.slug);
  // Each city draws a different slice of the catalogue, so eleven pages no
  // longer show a visitor the same eight photographs.
  // photosForArea puts this city's own projects first, so the hero is local
  // work wherever we have it.
  const [heroPhoto, ...cityPhotos] = photosForArea(city.slug, allSlugs, 6);
  const localCount = portfolioProjects.filter(
    (p) => p.location.toLowerCase().replace(/\s+/g, "-") === city.slug
  ).length;

  const nearbyAreas = city.nearbyAreas
    .map((slug) => getAreaBySlug(slug))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  const { items: cityCaseStudies, hasLocal: hasLocalCaseStudy } = caseStudiesForArea(
    city.slug,
    allSlugs,
    3
  );
  const permitGuideCities = new Set([
    "los-altos",
    "los-altos-hills",
    "palo-alto",
    "saratoga",
    "los-gatos",
  ]);
  const hasSpecificPermitGuide = permitGuideCities.has(city.slug);

  // A WebPage about the one business entity (declared in the root layout),
  // listing what that business offers here. Re-describing the business on
  // every city page created a dozen competing LocalBusiness entities.
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${BASE_URL}/areas/${city.slug}`,
    url: `${BASE_URL}/areas/${city.slug}`,
    name: city.metaTitle,
    description: city.metaDescription,
    image: `${BASE_URL}${heroPhoto.src}`,
    about: { "@id": `${BASE_URL}/#business` },
    mainEntity: services.map((service) => ({
      "@type": "Service",
      name: `${service.title} in ${city.name}, CA`,
      description: service.shortDesc,
      url: `${BASE_URL}/services/${service.slug}`,
      areaServed: { "@type": "City", name: `${city.name}, CA` },
      provider: { "@id": `${BASE_URL}/#business` },
    })),
  };

  const cityFaqs = faqsForCity(city);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: cityFaqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
      { "@type": "ListItem", position: 2, name: "Areas We Serve", item: `${BASE_URL}/areas` },
      {
        "@type": "ListItem",
        position: 3,
        name: city.name,
        item: `${BASE_URL}/areas/${city.slug}`,
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div>
        <PageHero
          eyebrow={`${city.name}, CA · ${city.county} County`}
          title={city.h1 ?? `Landscaping in ${city.name}, CA`}
          lede={city.heroText}
          image={{ src: heroPhoto.src, alt: heroPhoto.alt }}
          caption={heroPhoto.caption}
          ctaHref="#contact"
          facts={[
            { label: "Built by", value: "Our own crew" },
            { label: "Projects built", value: "100+" },
            { label: "Rated", value: "5.0 Google & Yelp" },
            { label: "Licensed", value: "CSLB #1101860" },
          ]}
          above={
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-ivory/70">
              <Link href="/" className="hover:text-ivory">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/areas" className="hover:text-ivory">Service areas</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{city.name}</span>
            </nav>
          }
        />

        <section className="section-y">
          <div className="container-x flex flex-col gap-16 lg:flex-row lg:gap-24">
            <div className="min-w-0 flex-1">
              <p className="eyebrow mb-6">Designing for {city.name}</p>
              <h2 className="t-statement">
                Why {city.name} homeowners <em>build with us.</em>
              </h2>
              <div className="mt-10 max-w-[68ch] space-y-6 text-[16px] leading-relaxed text-muted">
                {city.content.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </div>
            <aside className="flex flex-col gap-12 lg:w-[34%] lg:shrink-0">
              <div>
                <h2 className="eyebrow mb-4 font-sans">Landscaping services in {city.name}</h2>
                <ul className="border-t border-ink/15">
                  {services.map((s) => (
                    <li key={s.slug} className="border-b border-ink/15">
                      <Link href={`/services/${s.slug}`} className="group flex min-h-[44px] items-center justify-between gap-4 py-3">
                        <span className="font-heading text-[1.35rem] leading-tight">{s.title}</span>
                        <ArrowRight className="h-4 w-4 shrink-0 text-bronze-ink transition-transform group-hover:translate-x-1" strokeWidth={1.5} />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="eyebrow mb-4">Planning guides</p>
                <ul className="border-t border-ink/15 text-[15px]">
                  <li className="border-b border-ink/15">
                    <Link href="/blog/bay-area-backyard-permits-tree-protection-guide" className="flex min-h-[44px] items-center justify-between gap-4 py-3 hover:text-bronze-ink">
                      {hasSpecificPermitGuide
                        ? `${city.name} permit & tree protection rules`
                        : "Bay Area permits & tree protection guide"}
                      <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                    </Link>
                  </li>
                  <li className="border-b border-ink/15">
                    <Link href="/blog/how-to-choose-landscaping-contractor-bay-area" className="flex min-h-[44px] items-center justify-between gap-4 py-3 hover:text-bronze-ink">
                      How to choose a Bay Area landscaping contractor
                      <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                    </Link>
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        </section>

        <PhotoGallery
          dark
          photos={cityPhotos}
          title={localCount > 1 ? `Our work in ${city.name}` : "Recent work nearby"}
          intro={
            localCount > 1
              ? `Projects we built in ${city.name} lead, followed by recent builds across the Bay Area.`
              : "Recent builds across the Bay Area."
          }
          action={
            <Link href="/portfolio" className="link-line self-start text-ivory">
              The full portfolio <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
          }
        />

        <section className="section-y">
          <div className="container-x">
            <SectionHead
              eyebrow="Case studies"
              title={
                hasLocalCaseStudy ? (
                  <>
                    From {city.name} <em>and nearby.</em>
                  </>
                ) : (
                  <>
                    Recent Bay Area <em>case studies.</em>
                  </>
                )
              }
              note="Starting brief, craft details, and full photo walkthroughs from completed builds."
            />
            <ul className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {cityCaseStudies.map((cs) => (
                <li key={cs.slug}>
                  <Link href={`/portfolio/${cs.slug}`} className="group flex flex-col gap-4">
                    <div className="relative aspect-[4/5] overflow-hidden bg-sand">
                      <Image
                        src={cs.heroImage.src}
                        alt={cs.heroImage.alt}
                        fill
                        quality={78}
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                      />
                    </div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                      {cs.category} · {cs.location}
                    </span>
                    <span className="font-heading text-[1.75rem] leading-tight">{cs.shortTitle}</span>
                    <span className="line-clamp-3 text-[15px] leading-relaxed text-muted">{cs.summary}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-sand">
          <div className="container-x flex flex-col gap-12 py-20 sm:py-28 lg:flex-row lg:gap-20 lg:py-32">
            <div className="lg:w-[34%] lg:shrink-0">
              <p className="eyebrow mb-5">Local questions</p>
              <h2 className="t-h2">
                Working with us <em>in {city.name}.</em>
              </h2>
              <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-muted">
                What {city.name} homeowners ask before they book a consultation.
              </p>
            </div>
            <div className="min-w-0 flex-1">
              <Accordion items={cityFaqs} idPrefix={`city-${city.slug}`} />
            </div>
          </div>
        </section>

        <Testimonials />

        <section className="container-x pb-20 sm:pb-24">
          <div className="flex flex-col gap-5 border-t border-ink/15 pt-8 sm:flex-row sm:items-center">
            <p className="eyebrow sm:w-48 sm:shrink-0">Nearby areas</p>
            <div className="flex flex-wrap gap-2">
              {nearbyAreas.map((nearby) => (
                <Link
                  key={nearby.slug}
                  href={`/areas/${nearby.slug}`}
                  className="inline-flex min-h-[44px] items-center border border-ink/20 px-5 text-sm hover:border-text"
                >
                  {nearby.name}
                </Link>
              ))}
              <Link href="/areas" className="inline-flex min-h-[44px] items-center px-2 text-sm underline underline-offset-4">
                All service areas
              </Link>
            </div>
          </div>
        </section>

        <ContactCTA
          title={`Book a design consultation in ${city.name}`}
          subtitle="Tell us about the yard. The design consultation is free, and in the paid design phase you see the yard in 3D before anything is built."
          detailsPlaceholder={`What are you picturing for your ${city.name} yard? Rough size, what you want to use it for, anything you already know you want.`}
        />
      </div>
    </>
  );
}
