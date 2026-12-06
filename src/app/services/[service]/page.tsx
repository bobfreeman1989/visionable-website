import { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, ArrowRight } from "lucide-react";
import { services, getServiceBySlug, contactOptionForService } from "@/lib/services";
import { areas } from "@/lib/areas";
import { photosForService, heroForService, tagsForService } from "@/content/gallery";
import { caseStudiesForService } from "@/content/case-studies";
import { serviceFacts } from "@/content/service-facts";
import PageHero from "@/components/sections/PageHero";
import PhotoGallery from "@/components/sections/PhotoGallery";
import AlternatingFeatures from "@/components/sections/AlternatingFeatures";
import RelatedCards from "@/components/sections/RelatedCards";
import Accordion from "@/components/sections/Accordion";
import BeforeAfter from "@/components/BeforeAfter";
import ContactCTA from "@/components/ContactCTA";

const BASE_URL = "https://visionablelandscaping.com";

export function generateStaticParams() {
  return services.map((s) => ({ service: s.slug }));
}

export function generateMetadata({ params }: { params: { service: string } }): Metadata {
  const service = getServiceBySlug(params.service);
  if (!service) return {};

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      url: `${BASE_URL}/services/${service.slug}`,
      images: [{ url: heroForService(service.slug).src }],
    },
    // Without this the root layout's generic card text is what gets shared,
    // so every service URL previews identically on X.
    twitter: {
      card: "summary_large_image",
      title: service.metaTitle,
      description: service.metaDescription,
      images: [heroForService(service.slug).src],
    },
    alternates: {
      canonical: `/services/${service.slug}`,
    },
  };
}

export default function ServicePage({ params }: { params: { service: string } }) {
  const service = getServiceBySlug(params.service);
  if (!service) notFound();

  const facts = serviceFacts[service.slug];
  const related = service.related.flatMap((slug) => getServiceBySlug(slug) ?? []);

  // One ranked pull, partitioned so the hero, the feature rows, the gallery
  // and the related-service cards never show the same photograph twice.
  // Also skip photos of the San Jose porcelain patio when BeforeAfter already
  // displays that exact yard (case-2-after-1280.webp).
  const svcTags = tagsForService(service.slug);
  const showsCase2BeforeAfter = svcTags.some((t) => ["pavers", "hardscape", "drainage"].includes(t));
  const initialExcludeList = showsCase2BeforeAfter
    ? ["/photos/services/patios04.webp", "/photos/services/lighting02.webp"]
    : [];
  const initialExclude = initialExcludeList.length > 0 ? new Set(initialExcludeList) : undefined;
  const hero = heroForService(service.slug, initialExclude);
  const ranked = photosForService(service.slug, 8, new Set([...initialExcludeList, hero.src]));
  const featurePhotos = ranked.slice(0, 3);
  // The gallery heading says each build includes this service, so photos that
  // only filled out the ranking stay out of it.
  const leadTag = svcTags[0];
  const gallery = ranked.slice(3, 8).filter((p) => p.tags.includes(leadTag));
  const usedOnPage = new Set<string>([
    ...initialExcludeList,
    hero.src,
    ...featurePhotos.map((p) => p.src),
    ...gallery.map((p) => p.src),
  ]);

  // Pair each body paragraph with a photo so the explanation sits beside
  // evidence of it rather than running as a column of prose.
  const features = service.content.slice(0, 3).map((paragraph, i) => ({
    title:
      [
        `${service.title} with Visionable`,
        "How we build it",
        // The third paragraph covers timelines, warranties and how the service
        // fits a larger build; a "materials" heading over it did not match.
        "What to expect",
      ][i] ?? service.title,
    body: paragraph,
    bullets: i === 0 ? service.benefits.slice(0, 3) : i === 1 ? service.benefits.slice(3, 6) : undefined,
    image: featurePhotos[i % featurePhotos.length] ?? hero,
  }));

  const serviceCaseStudies = caseStudiesForService(service.slug).slice(0, 3);
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.metaDescription,
    url: `${BASE_URL}/services/${service.slug}`,
    image: `${BASE_URL}${hero.src}`,
    // The business itself is declared once, in the root layout.
    provider: { "@id": `${BASE_URL}/#business` },
    areaServed: areas.map((a) => ({ "@type": "City", name: `${a.name}, CA` })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
      { "@type": "ListItem", position: 2, name: "Services", item: `${BASE_URL}/services` },
      {
        "@type": "ListItem",
        position: 3,
        name: service.title,
        item: `${BASE_URL}/services/${service.slug}`,
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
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
          eyebrow="Design and build, by our own crew"
          title={service.h1 ?? service.title}
          lede={service.heroText}
          image={{ src: hero.src, alt: hero.alt }}
          facts={facts}
          ctaHref="#contact"
          above={
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-1.5 text-sm text-white/70 mb-6"
            >
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
              <Link href="/services" className="hover:text-white transition-colors">
                Services
              </Link>
              <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="text-white font-medium">{service.title}</span>
            </nav>
          }
        />

        <AlternatingFeatures features={features} />

        {gallery.length > 0 && (
          <PhotoGallery
            photos={gallery}
            title={`Recent ${service.title.toLowerCase()} projects`}
            intro={`Builds from across the Bay Area where ${service.title.toLowerCase()} is part of the work.`}
            action={
              <Link
                href="/portfolio"
                className="text-primary font-semibold inline-flex items-center gap-1.5 hover:underline shrink-0"
              >
                See the full portfolio <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
              </Link>
            }
          />
        )}

        <BeforeAfter tags={tagsForService(service.slug)} />

        {serviceCaseStudies.length > 0 && (
          <section className="py-14 md:py-16 bg-surface border-t border-stone-200/80">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-8">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary mb-2">
                    Case studies
                  </p>
                  <h2 className="text-3xl md:text-4xl text-stone-900">
                    Featured case studies
                  </h2>
                </div>
                <Link
                  href="/portfolio"
                  className="text-sm font-semibold text-primary hover:underline inline-flex items-center gap-1.5 shrink-0"
                >
                  All case studies <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                </Link>
              </div>
              <ul className="grid gap-5 md:grid-cols-3">
                {serviceCaseStudies.map((cs) => (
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
                          sizes="(max-width: 768px) 100vw, 33vw"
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
            </div>
          </section>
        )}

        <section className="py-14 md:py-16 bg-background">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl text-stone-900 mb-3">
              {service.title} questions, answered
            </h2>
            <p className="text-stone-600 mb-8">
              The things Bay Area homeowners ask us most before starting.
            </p>
            <Accordion items={service.faqs} idPrefix={`svc-${service.slug}`} />
          </div>
        </section>

        <RelatedCards
          title="Pairs well with"
          intro="Most projects combine two or three of these. We build them as one job, on one timeline."
          cards={related.map((s) => {
            const photo = heroForService(s.slug, usedOnPage);
            usedOnPage.add(photo.src);
            return {
              href: `/services/${s.slug}`,
              title: s.title,
              blurb: s.shortDesc,
              image: { src: photo.src, alt: photo.alt },
            };
          })}
        />

        <section className="py-12 bg-background border-t border-stone-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-xl text-stone-900 mb-4">
              {service.title} near you
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {areas.map((area) => (
                <Link
                  key={area.slug}
                  href={`/areas/${area.slug}`}
                  className="bg-white border border-stone-200 rounded-full px-4 py-2 text-sm text-stone-700 hover:text-primary hover:border-primary/40 transition-colors"
                >
                  {area.name}
                </Link>
              ))}
            </div>
          </div>
        </section>


        <ContactCTA
          title={`Start your ${service.title.toLowerCase()} project`}
          subtitle="Tell us about the space. The design consultation is free, and in the paid design phase you see the yard in 3D before anything is built."
          defaultService={contactOptionForService(service.slug)}
          detailsPlaceholder={`What are you picturing for your ${service.title.toLowerCase()}? Rough size, current condition, anything you already know you want.`}
        />
      </div>
    </>
  );
}
