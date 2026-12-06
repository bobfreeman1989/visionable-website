import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, ChevronRight, FileText, MapPin } from "lucide-react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import PageHero from "@/components/sections/PageHero";
import ContactCTA from "@/components/ContactCTA";
import { CaseStudyGallery } from "@/components/portfolio/CaseStudyGallery";
import { caseStudies, getCaseStudyBySlug } from "@/content/case-studies";
import { getServiceBySlug } from "@/lib/services";
import { areas, getAreaBySlug } from "@/lib/areas";

const BASE_URL = "https://visionablelandscaping.com";

export function generateStaticParams() {
  return caseStudies.map((cs) => ({ slug: cs.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const cs = getCaseStudyBySlug(params.slug);
  if (!cs) return {};

  return {
    title: `${cs.title} | Portfolio | Visionable Landscaping`,
    description: cs.summary,
    openGraph: {
      title: `${cs.title} | Visionable Landscaping`,
      description: cs.summary,
      url: `${BASE_URL}/portfolio/${cs.slug}`,
      images: [{ url: cs.heroImage.src }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${cs.title} | Visionable Landscaping`,
      description: cs.summary,
      images: [cs.heroImage.src],
    },
    alternates: {
      canonical: `/portfolio/${cs.slug}`,
    },
  };
}

export default function CaseStudyPage({
  params,
}: {
  params: { slug: string };
}) {
  const cs = getCaseStudyBySlug(params.slug);
  if (!cs) notFound();

  const relatedServices = cs.serviceSlugs.flatMap(
    (slug) => getServiceBySlug(slug) ?? []
  );
  const siblings = caseStudies.filter((c) => c.slug !== cs.slug).slice(0, 3);
  const projectArea = cs.citySlug ? getAreaBySlug(cs.citySlug) : undefined;
  const orderedAreas = projectArea
    ? [projectArea, ...areas.filter((a) => a.slug !== projectArea.slug)]
    : areas;

  const creativeWorkSchema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${BASE_URL}/portfolio/${cs.slug}#case-study`,
    url: `${BASE_URL}/portfolio/${cs.slug}`,
    name: cs.title,
    description: cs.summary,
    image: [
      `${BASE_URL}${cs.heroImage.src}`,
      ...cs.gallery.map((g) => `${BASE_URL}${g.src}`),
    ],
    dateModified: cs.updatedAt,
    creator: { "@id": `${BASE_URL}/#business` },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "Portfolio",
        item: `${BASE_URL}/portfolio`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: cs.shortTitle,
        item: `${BASE_URL}/portfolio/${cs.slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(creativeWorkSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <Nav />
      <main id="main-content" className="pt-16">
        <PageHero
          eyebrow={`${cs.category} · ${cs.location}`}
          title={cs.title}
          lede={cs.summary}
          image={cs.heroImage}
          ctaHref="#contact"
          above={
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-1.5 text-sm text-white/75 mb-5"
            >
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
              <Link
                href="/portfolio"
                className="hover:text-white transition-colors"
              >
                Portfolio
              </Link>
              <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="text-white font-medium">{cs.shortTitle}</span>
            </nav>
          }
          facts={[
            { label: "Location", value: cs.location },
            { label: "Category", value: cs.category },
            { label: "Design", value: "3D before build" },
            { label: "Built by", value: "Our own crew" },
          ]}
        />

        {/* Project Brief & Specifications */}
        <section className="py-14 md:py-16 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
              <div className="space-y-10">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary mb-2">
                    01 · The starting point &amp; brief
                  </p>
                  <h2 className="text-3xl md:text-4xl text-stone-900 mb-4">
                    What the yard needed to solve
                  </h2>
                  <p className="text-stone-600 text-lg leading-relaxed max-w-[68ch]">
                    {cs.challenge}
                  </p>
                </div>

                <div className="border-t border-stone-200 pt-10">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary mb-2">
                    02 · Design &amp; build execution
                  </p>
                  <h2 className="text-3xl md:text-4xl text-stone-900 mb-4">
                    How our crew built it
                  </h2>
                  <p className="text-stone-600 text-lg leading-relaxed max-w-[68ch]">
                    {cs.solution}
                  </p>
                </div>

                <div className="rounded-2xl border border-stone-200 bg-surface p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <FileText
                      className="w-5 h-5 text-primary shrink-0 mt-0.5"
                      strokeWidth={1.5}
                    />
                    <div>
                      <p className="text-sm font-semibold text-stone-900">
                        Want the full planning breakdown?
                      </p>
                      <p className="text-sm text-stone-500">
                        Read the companion design notes and homeowner takeaways
                        for this build.
                      </p>
                    </div>
                  </div>
                  <Link
                    href={`/blog/${cs.relatedBlogSlug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline shrink-0"
                  >
                    Read design notes
                    <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                  </Link>
                </div>
              </div>

              <aside className="lg:sticky lg:top-24 bg-surface rounded-2xl border border-stone-200 p-7 space-y-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary mb-3">
                    Scope included
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {cs.scopeTags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-[#EDF3EE] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.05em] text-primary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="border-t border-stone-200 pt-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary mb-3">
                    Craft &amp; material details
                  </p>
                  <ul className="space-y-2.5">
                    {cs.craftDetails.map((detail) => (
                      <li
                        key={detail}
                        className="flex items-start gap-2.5 text-sm text-stone-600 leading-relaxed"
                      >
                        <Check
                          className="w-4 h-4 text-primary shrink-0 mt-0.5"
                          strokeWidth={1.5}
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {relatedServices.length > 0 && (
                  <div className="border-t border-stone-200 pt-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-stone-500 mb-3">
                      Explore matching services
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {relatedServices.map((svc) => (
                        <Link
                          key={svc.slug}
                          href={`/services/${svc.slug}`}
                          className="rounded-full border border-stone-200 bg-white px-3.5 py-1.5 text-xs font-medium text-stone-700 hover:border-primary hover:text-primary transition-colors"
                        >
                          {svc.title}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {projectArea && (
                  <div className="border-t border-stone-200 pt-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-stone-500 mb-3">
                      Project location
                    </p>
                    <Link
                      href={`/areas/${projectArea.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                    >
                      <MapPin className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                      Landscaping in {projectArea.name}, CA
                      <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                    </Link>
                  </div>
                )}

                <div className="border-t border-stone-200 pt-5">
                  <Link
                    href="#contact"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-primary hover:bg-primary-dark text-white px-5 py-3 text-sm font-semibold transition-colors"
                  >
                    Plan a similar yard
                    <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                  </Link>
                </div>
              </aside>
            </div>
          </div>
        </section>

        <CaseStudyGallery photos={cs.gallery} title={cs.shortTitle} />

        <section className="py-12 bg-background border-t border-stone-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between mb-4">
              <h2 className="text-xl text-stone-900">
                {projectArea
                  ? `Built in ${projectArea.name} — serving nearby Bay Area cities`
                  : "Bay Area cities where we build projects like this"}
              </h2>
              <Link
                href="/areas"
                className="text-sm font-semibold text-primary hover:underline inline-flex items-center gap-1 shrink-0"
              >
                All service areas <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
              </Link>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {orderedAreas.map((area) => (
                <Link
                  key={area.slug}
                  href={`/areas/${area.slug}`}
                  className={`rounded-full px-4 py-2 text-sm transition-colors border ${
                    projectArea?.slug === area.slug
                      ? "bg-primary/10 border-primary/40 text-primary font-medium"
                      : "bg-white border-stone-200 text-stone-700 hover:text-primary hover:border-primary/40"
                  }`}
                >
                  {area.name}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* More Case Studies */}
        <section className="py-14 md:py-16 bg-background border-t border-stone-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-9">
              <div>
                <h2 className="text-3xl md:text-4xl text-stone-900 mb-2">
                  More case studies
                </h2>
                <p className="text-stone-600 max-w-xl">
                  Explore other complete builds from our design-build archive.
                </p>
              </div>
              <div className="flex flex-wrap gap-5 text-sm font-semibold">
                <Link
                  href="/reviews"
                  className="text-primary hover:underline inline-flex items-center gap-1"
                >
                  Read verified homeowner reviews
                  <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                </Link>
                <Link
                  href="/portfolio"
                  className="text-stone-700 hover:text-primary inline-flex items-center gap-1"
                >
                  All portfolio work
                  <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                </Link>
              </div>
            </div>

            <ul className="grid gap-5 md:grid-cols-3">
              {siblings.map((item) => (
                <li
                  key={item.slug}
                  className="group relative overflow-hidden rounded-2xl border border-stone-200 bg-white transition-[transform,box-shadow,border-color] hover:-translate-y-1 hover:shadow-lg hover:border-primary/30"
                >
                  <span
                    aria-hidden="true"
                    className="block h-0.5 w-full bg-primary origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
                  />
                  <Link href={`/portfolio/${item.slug}`} className="block">
                    <div className="relative aspect-[4/3] overflow-hidden bg-stone-100">
                      <Image
                        src={item.heroImage.src}
                        alt={item.heroImage.alt}
                        fill
                        quality={78}
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-6">
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary mb-1.5">
                        {item.category} ·{" "}
                        <span className="inline-flex items-center gap-0.5">
                          <MapPin className="w-3 h-3 inline" strokeWidth={1.5} />
                          {item.location}
                        </span>
                      </p>
                      <h3 className="text-xl text-stone-900 mb-2 group-hover:text-primary transition-colors">
                        {item.shortTitle}
                      </h3>
                      <p className="text-sm text-stone-600 line-clamp-2 mb-4">
                        {item.summary}
                      </p>
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                        Read case study
                        <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                      </span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <ContactCTA
          title={`Picture something like ${cs.shortTitle}?`}
          subtitle="Book a free on-site design consultation. In the paid design phase we model your yard in 3D before construction starts on a fixed-price contract."
          defaultService={cs.defaultContactService}
          detailsPlaceholder={`Tell us what caught your eye in ${cs.shortTitle}, plus your city and how you want to use your yard.`}
        />
      </main>
      <Footer />
    </>
  );
}
