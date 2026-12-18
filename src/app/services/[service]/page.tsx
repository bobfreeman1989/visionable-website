import { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services, getServiceBySlug, contactOptionForService } from "@/lib/services";
import { areas } from "@/lib/areas";
import { photosForService, heroForService, tagsForService } from "@/content/gallery";
import { caseStudiesForService } from "@/content/case-studies";
import { serviceFacts } from "@/content/service-facts";
import { serviceCities } from "@/content/contact";
import PageHero from "@/components/sections/PageHero";
import PhotoGallery from "@/components/sections/PhotoGallery";
import AlternatingFeatures from "@/components/sections/AlternatingFeatures";
import RelatedCards from "@/components/sections/RelatedCards";
import Accordion from "@/components/sections/Accordion";
import BeforeAfter from "@/components/BeforeAfter";
import ContactCTA from "@/components/ContactCTA";
import { SectionHead } from "@/components/sections/CtaSections";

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
    areaServed: serviceCities.map((city) => ({ "@type": "City", name: `${city}, CA` })),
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
      <div>
        <PageHero
          eyebrow="Design and build, by our own crew"
          title={service.h1 ?? service.title}
          lede={service.heroText}
          image={{ src: hero.src, alt: hero.alt }}
          caption={hero.caption}
          facts={facts}
          ctaHref="#contact"
          above={
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-ivory/70">
              <Link href="/" className="hover:text-ivory">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/services" className="hover:text-ivory">Services</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{service.title}</span>
            </nav>
          }
        />

        <AlternatingFeatures features={features} />

        {gallery.length > 0 && (
          <PhotoGallery
            dark
            photos={gallery}
            title={`Recent ${service.title.toLowerCase()} projects`}
            intro={`Builds from across the Bay Area where ${service.title.toLowerCase()} is part of the work.`}
            action={
              <Link href="/portfolio" className="link-line self-start text-ivory">
                The full portfolio <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>
            }
          />
        )}

        {serviceCaseStudies.length > 0 && (
          <section className="section-y">
            <div className="container-x">
              <SectionHead
                eyebrow="Start to finish"
                title={
                  <>
                    {service.title} <em>case studies.</em>
                  </>
                }
                action={
                  <Link href="/portfolio" className="link-line self-start lg:self-end">
                    All case studies <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                  </Link>
                }
              />
              <ul className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
                {serviceCaseStudies.map((cs) => (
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
        )}

        <BeforeAfter tags={tagsForService(service.slug)} />

        <section className="bg-sand">
          <div className="container-x flex flex-col gap-12 py-20 sm:py-28 lg:flex-row lg:gap-20 lg:py-32">
            <div className="lg:w-[34%] lg:shrink-0">
              <p className="eyebrow mb-5">Questions</p>
              <h2 className="t-h2">{service.title}, <em>answered.</em></h2>
              <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-muted">
                The things Bay Area homeowners ask us most before starting.
              </p>
            </div>
            <div className="min-w-0 flex-1">
              <Accordion items={service.faqs} idPrefix={`svc-${service.slug}`} />
            </div>
          </div>
        </section>

        <div className="pt-20 sm:pt-28 lg:pt-32">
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
        </div>

        <section className="container-x pb-20 sm:pb-28">
          <div className="flex flex-col gap-6 border-t border-ink/15 pt-8 lg:flex-row lg:gap-16">
            <h2 className="eyebrow font-sans lg:w-64 lg:shrink-0 lg:pt-2">{service.title} near you</h2>
            <p className="font-heading text-2xl font-light leading-[1.5] lg:text-[2rem]">
              {areas.map((area, i) => (
                <span key={area.slug}>
                  <Link href={`/areas/${area.slug}`} className="hover:text-bronze-ink">
                    {area.name}
                  </Link>
                  {i < areas.length - 1 && <span className="mx-3 text-ink/25" aria-hidden="true">/</span>}
                </span>
              ))}
            </p>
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
