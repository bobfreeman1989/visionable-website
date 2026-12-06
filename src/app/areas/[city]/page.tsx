import { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { MapPin, ChevronRight, ArrowRight, Phone, Mail } from "lucide-react";
import { areas, getAreaBySlug, faqsForCity } from "@/lib/areas";
import { services } from "@/lib/services";
import { photosForArea, portfolioProjects } from "@/content/gallery";
import { caseStudiesForArea } from "@/content/case-studies";
import PageHero from "@/components/sections/PageHero";
import PhotoGallery from "@/components/sections/PhotoGallery";
import Accordion from "@/components/sections/Accordion";
import Testimonials from "@/components/Testimonials";
import ContactCTA from "@/components/ContactCTA";
import PhoneLink from "@/components/PhoneLink";
import { ratingShort } from "@/content/reviews";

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

      <div className="pt-16">
        <PageHero
          eyebrow={`${city.county} County · Bay Area`}
          title={city.h1 ?? `Landscaping in ${city.name}, CA`}
          lede={city.heroText}
          image={{ src: heroPhoto.src, alt: heroPhoto.alt }}
          ctaHref="#contact"
          facts={[
            { label: "Built by", value: "Our own crew" },
            { label: "Projects built", value: "100+" },
            { label: "Rated", value: ratingShort },
            { label: "Licensed", value: "CSLB #1101860" },
          ]}
          above={
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-1.5 text-sm text-white/70 mb-6"
            >
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
              <Link href="/areas" className="hover:text-white transition-colors">
                Areas We Serve
              </Link>
              <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="text-white font-medium">{city.name}</span>
            </nav>
          }
        />

        {/* Local context + a sticky contact rail */}
        <section className="py-14 md:py-16 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-3 gap-10 lg:gap-14">
              <div className="lg:col-span-2">
                <h2 className="text-3xl md:text-4xl text-stone-900 mb-6">
                  Why {city.name} homeowners build with us
                </h2>
                <div className="space-y-5">
                  {city.content.map((paragraph, i) => (
                    <p key={i} className="text-stone-600 leading-relaxed text-lg">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>

              <aside className="lg:sticky lg:top-24 lg:self-start space-y-5">
                <div className="bg-primary text-white rounded-2xl p-6">
                  <h3 className="text-lg mb-1">Free design consultation in {city.name}</h3>
                  <p className="text-green-100 text-sm mb-5">
                    We visit and measure for free. 3D renderings are part of the paid design phase.
                  </p>
                  <div className="space-y-3 text-sm">
                    <PhoneLink location="city_sidebar" className="flex items-center gap-2 hover:underline">
                      <Phone className="w-4 h-4" strokeWidth={1.5} /> (510) 755-5616
                    </PhoneLink>
                    <a
                      href="mailto:info@visionablelandscaping.com"
                      className="flex items-center gap-2 hover:underline break-all"
                    >
                      <Mail className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                      info@visionablelandscaping.com
                    </a>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                      Serving {city.name} &amp; nearby cities
                    </div>
                  </div>
                  <Link
                    href="#contact"
                    className="mt-5 block text-center bg-white text-primary font-semibold py-3 rounded-lg hover:bg-stone-100 transition-colors"
                  >
                    Book Consultation
                  </Link>
                </div>

                <div className="bg-surface rounded-2xl p-6 border border-stone-200">
                  <h3 className="text-lg text-stone-900 mb-3">Nearby areas</h3>
                  <ul className="space-y-2 text-sm">
                    {nearbyAreas.map((nearby) => (
                      <li key={nearby.slug}>
                        <Link
                          href={`/areas/${nearby.slug}`}
                          className="text-primary hover:underline inline-flex items-center gap-1"
                        >
                          Landscaping in {nearby.name}
                          <ArrowRight className="w-3 h-3" strokeWidth={1.5} />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-surface rounded-2xl p-6 border border-stone-200">
                  <h3 className="text-lg text-stone-900 mb-3">Planning guides</h3>
                  <ul className="space-y-2.5 text-sm">
                    <li>
                      <Link
                        href="/blog/bay-area-backyard-permits-tree-protection-guide"
                        className="text-primary hover:underline inline-flex items-start gap-1.5"
                      >
                        <span>
                          {hasSpecificPermitGuide
                            ? `${city.name} permit & tree protection rules`
                            : "Bay Area permits & tree protection guide"}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 mt-1 shrink-0" strokeWidth={1.5} />
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/blog/how-to-choose-landscaping-contractor-bay-area"
                        className="text-primary hover:underline inline-flex items-start gap-1.5"
                      >
                        <span>How to choose a Bay Area landscaping contractor</span>
                        <ArrowRight className="w-3.5 h-3.5 mt-1 shrink-0" strokeWidth={1.5} />
                      </Link>
                    </li>
                  </ul>
                </div>
              </aside>
            </div>
          </div>
        </section>

        <PhotoGallery
          photos={cityPhotos}
          title={localCount > 1 ? `Our work in ${city.name}` : "Recent work nearby"}
          intro={
            localCount > 1
              ? `Projects we built in ${city.name} lead, followed by recent builds across the Bay Area.`
              : "Recent builds across the Bay Area."
          }
          action={
            <Link
              href="/portfolio"
              className="text-primary font-semibold inline-flex items-center gap-1.5 hover:underline shrink-0"
            >
              See the full portfolio <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </Link>
          }
        />

        <section className="py-14 md:py-16 bg-surface border-t border-stone-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary mb-2">
                  Case studies
                </p>
                <h2 className="text-3xl md:text-4xl text-stone-900">
                  {hasLocalCaseStudy
                    ? `Project breakdowns from ${city.name} & the Bay Area`
                    : "Recent Bay Area case studies"}
                </h2>
                <p className="text-stone-600 mt-2 max-w-2xl">
                  Starting brief, craft details, and full photo walkthroughs from completed builds.
                </p>
              </div>
              <Link
                href="/portfolio"
                className="text-sm font-semibold text-primary hover:underline inline-flex items-center gap-1.5 shrink-0"
              >
                All case studies <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
              </Link>
            </div>

            {/* Desktop: 3 visual cards matching service pages */}
            <ul className="hidden md:grid gap-5 md:grid-cols-3">
              {cityCaseStudies.map((cs) => (
                <li
                  key={cs.slug}
                  className="group overflow-hidden rounded-2xl border border-stone-200 bg-white transition-[transform,box-shadow,border-color] hover:-translate-y-1 hover:shadow-lg hover:border-primary/30"
                >
                  <span
                    aria-hidden="true"
                    className="block h-0.5 w-full bg-primary origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
                  />
                  <Link href={`/portfolio/${cs.slug}`} className="block">
                    <div className="relative aspect-[4/3] overflow-hidden bg-stone-100">
                      <Image
                        src={cs.heroImage.src}
                        alt={cs.heroImage.alt}
                        fill
                        quality={78}
                        sizes="33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-5">
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary mb-1">
                        {cs.category} · {cs.location}
                      </p>
                      <h3 className="text-lg text-stone-900 mb-1.5 group-hover:text-primary transition-colors">
                        {cs.shortTitle}
                      </h3>
                      <p className="text-sm text-stone-600 line-clamp-2 mb-3">
                        {cs.summary}
                      </p>
                      <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary">
                        Read case study
                        <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                      </span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>

            {/* Mobile: compact hairline-divided text list per DESIGN.md */}
            <ul className="md:hidden divide-y divide-stone-200 border-t border-b border-stone-200">
              {cityCaseStudies.map((cs) => (
                <li key={cs.slug}>
                  <Link
                    href={`/portfolio/${cs.slug}`}
                    className="group flex items-start justify-between gap-4 py-4"
                  >
                    <span>
                      <span className="block text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                        {cs.category} · {cs.location}
                      </span>
                      <span className="block font-heading text-lg text-stone-900 group-hover:text-primary transition-colors mt-0.5">
                        {cs.shortTitle}
                      </span>
                      <span className="block text-sm text-stone-600 line-clamp-2 mt-1">
                        {cs.summary}
                      </span>
                    </span>
                    <ArrowRight
                      className="w-4 h-4 mt-1.5 shrink-0 text-stone-400 group-hover:text-primary transition-colors"
                      strokeWidth={1.5}
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* A compact list rather than ten photo cards: the card version reused the
            same few service photos three times over and ran to two and a half
            screens on a phone. The photography on this page is the gallery above. */}
        <section className="py-14 md:py-16 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl text-stone-900 mb-3">
              Landscaping services in {city.name}
            </h2>
            <p className="text-stone-600 mb-8 max-w-2xl">
              Every service built by our own crew, from the first sketch to the final walkthrough.
            </p>
            <ul className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3 border-t border-stone-200">
              {services.map((s) => (
                <li key={s.slug} className="border-b border-stone-200">
                  <Link
                    href={`/services/${s.slug}`}
                    className="group flex items-start justify-between gap-4 py-4"
                  >
                    <span>
                      <span className="block font-heading text-lg text-stone-900 group-hover:text-primary transition-colors">
                        {s.title}
                      </span>
                      <span className="block text-sm text-stone-500 mt-0.5">{s.shortDesc}</span>
                    </span>
                    <ArrowRight
                      className="w-4 h-4 mt-1.5 shrink-0 text-stone-400 group-hover:text-primary transition-colors"
                      strokeWidth={1.5}
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="py-14 md:py-16 bg-surface">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl text-stone-900 mb-3">
              Working with us in {city.name}
            </h2>
            <p className="text-stone-600 mb-8">
              What {city.name} homeowners ask before they book a consultation.
            </p>
            <Accordion items={cityFaqs} idPrefix={`city-${city.slug}`} />
          </div>
        </section>

        <Testimonials />


        <ContactCTA
          title={`Book a free design consultation in ${city.name}`}
          subtitle="Tell us about the yard. The design consultation is free, and in the paid design phase you see the yard in 3D before anything is built."
          detailsPlaceholder={`What are you picturing for your ${city.name} yard? Rough size, what you want to use it for, anything you already know you want.`}
        />
      </div>
    </>
  );
}
