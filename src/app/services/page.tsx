import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Process from "@/components/Process";
import { services } from "@/lib/services";
import { areas } from "@/lib/areas";
import { heroForService } from "@/content/gallery";
import { serviceFacts } from "@/content/service-facts";
import { ratingShort } from "@/content/reviews";
import PageHeader from "@/components/sections/PageHeader";
import { CtaPlain, SectionHead } from "@/components/sections/CtaSections";

const BASE_URL = "https://visionablelandscaping.com";

export const metadata: Metadata = {
  title: "Landscaping Services Bay Area | Visionable Landscaping",
  description:
    "Landscape design-build services for Bay Area homes: pavers, turf, pergolas, outdoor kitchens, fencing, drainage, lighting, retaining walls and full remodels.",
  openGraph: {
    title: "Landscaping Services Bay Area | Visionable Landscaping",
    description:
      "Pavers, artificial turf, pergolas, fencing, irrigation, drainage, landscape design, outdoor lighting, retaining walls, and complete backyard remodels from Visionable Landscaping.",
    url: `${BASE_URL}/services`,
  },
  alternates: {
    canonical: "/services",
  },
};

const servicesItemListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Visionable Landscaping Services",
  itemListElement: services.map((service, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: service.title,
    url: `${BASE_URL}/services/${service.slug}`,
  })),
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
    { "@type": "ListItem", position: 2, name: "Services", item: `${BASE_URL}/services` },
  ],
};

/**
 * The three most-requested services get full photographic treatment; the rest
 * are a denser row list. A flat grid of ten identical cards is the template
 * look DESIGN.md explicitly rules out.
 */
const LEAD_SLUGS = ["complete-backyard-remodel", "landscape-design"];

export default function ServicesIndexPage() {
  const lead = LEAD_SLUGS.map((slug) => services.find((s) => s.slug === slug)).filter(
    (s): s is (typeof services)[number] => Boolean(s)
  );
  const rest = services.filter((s) => !LEAD_SLUGS.includes(s.slug));
  const band = ["outdoor-lighting", "hardscaping", "pergola-installation"].map((slug) => heroForService(slug));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesItemListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Nav />
      <main id="main-content">
        <PageHeader
          eyebrow="Services"
          crumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
          title={
            <>
              Design-build landscaping, <em>end to end.</em>
            </>
          }
          lede={
            <>
              Our own crew handles pavers, turf, pergolas, outdoor kitchens, fencing, irrigation,
              drainage, design, lighting, retaining walls and complete backyard remodels across the
              Bay Area.
              <span className="mt-4 block text-[13px] tracking-[0.04em]">{ratingShort}</span>
            </>
          }
        />

        <section className="container-x pb-20 lg:pb-32">
          <div className="mb-10 flex items-baseline justify-between border-t border-ink/15 pt-5">
            <p className="eyebrow">Where most projects start</p>
            <p className="text-[13px] text-muted">01 — 02</p>
          </div>
          <div className="flex flex-col gap-14 lg:flex-row lg:gap-12">
            {lead.map((service, i) => {
              const photo = heroForService(service.slug);
              const facts = serviceFacts[service.slug] ?? [];
              return (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className={`group flex flex-col gap-5 ${i === 0 ? "lg:basis-[56%]" : "lg:basis-[44%] lg:pt-24"}`}
                >
                  <div className={`relative overflow-hidden bg-sand ${i === 0 ? "aspect-[4/3] lg:aspect-[5/4]" : "aspect-[4/3]"}`}>
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 55vw"
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    />
                  </div>
                  <span className="flex flex-wrap justify-between gap-2 text-xs uppercase tracking-[0.12em] text-muted">
                    <span>0{i + 1}</span>
                    {facts[0] && (
                      <span>
                        {facts[0].label}: {facts[0].value}
                      </span>
                    )}
                  </span>
                  <h2 className="font-heading text-[2.4rem] font-light leading-[1.04] lg:text-5xl">{service.title}</h2>
                  <p className="max-w-[52ch] text-[15px] leading-relaxed text-muted">{service.heroText}</p>
                  <span className="link-line self-start">
                    Explore {service.title.toLowerCase()} <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="container-x pb-20 lg:pb-32">
          <SectionHead
            eyebrow="Everything else we build"
            title={
              <>
                Each one alone, <em>or all of them together.</em>
              </>
            }
            note="Most of our projects combine several of these, planned in one drawing set and built by one crew."
          />
          <ol className="grid gap-x-16 border-t border-ink/15 lg:grid-cols-2 lg:border-t-0">
            {rest.map((service, i) => (
              <li key={service.slug} className={`border-b border-ink/15 ${i < 2 ? "lg:border-t" : ""}`}>
                <Link href={`/services/${service.slug}`} className="group flex min-h-[44px] items-baseline gap-6 py-6">
                  <span className="w-7 font-heading text-lg text-muted">{String(i + 3).padStart(2, "0")}</span>
                  <span className="flex-1">
                    <span className="block font-heading text-[1.75rem] leading-tight sm:text-3xl">{service.title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-muted">{service.shortDesc}</span>
                  </span>
                  <ArrowRight
                    className="h-5 w-5 self-center text-bronze-ink transition-transform duration-300 group-hover:translate-x-1"
                    strokeWidth={1.5}
                  />
                </Link>
              </li>
            ))}
          </ol>
        </section>

        <div className="grid gap-1 bg-ink sm:grid-cols-3" aria-hidden="false">
          {band.map((p) => (
            <div key={p.src} className="relative aspect-[4/3] sm:aspect-[4/5] lg:aspect-[4/3]">
              <Image src={p.src} alt={p.alt} fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover" />
            </div>
          ))}
        </div>

        <Process />

        <section className="container-x section-y">
          <div className="flex flex-col gap-8 lg:flex-row lg:gap-16">
            <p className="eyebrow lg:w-64 lg:shrink-0 lg:pt-3">Where we work</p>
            <p className="font-heading text-[1.75rem] font-light leading-[1.45] lg:text-[2.6rem]">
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

        <CtaPlain
          title={
            <>
              Not sure which <em>service fits?</em>
            </>
          }
          text="Start with a free design consultation. We will help you choose the right scope before you build."
        />
      </main>
      <Footer />
    </>
  );
}
