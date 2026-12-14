import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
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

  const next = caseStudies[(caseStudies.findIndex((c) => c.slug === cs.slug) + 1) % caseStudies.length];
  const meta = [
    { label: "Location", value: cs.location },
    { label: "Category", value: cs.category },
    { label: "Design", value: "3D before build" },
    { label: "Built by", value: "Our own crew" },
  ];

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
      <main id="main-content">
        <header className="container-x pb-12 pt-12 lg:pb-14 lg:pt-20">
          <nav aria-label="Breadcrumb" className="mb-8 text-xs text-muted">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link href="/" className="border-b border-ink/15 hover:text-text">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/portfolio" className="border-b border-ink/15 hover:text-text">Portfolio</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">{cs.shortTitle}</li>
            </ol>
          </nav>
          <p className="eyebrow mb-6">
            {cs.category} · {cs.location}
          </p>
          <h1 className="t-h1 max-w-[18ch]">{cs.title}</h1>
          <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-ink/15 pt-6 sm:grid-cols-4">
            {meta.map((m) => (
              <div key={m.label}>
                <dt className="mb-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">{m.label}</dt>
                <dd className="font-heading text-xl leading-snug lg:text-2xl">{m.value}</dd>
              </div>
            ))}
          </dl>
        </header>

        <div className="container-x">
          <div className="relative aspect-[4/3] overflow-hidden bg-sand md:aspect-[16/9] lg:aspect-[21/10]">
            <Image src={cs.heroImage.src} alt={cs.heroImage.alt} fill priority sizes="(max-width: 1312px) 100vw, 1312px" className="object-cover" />
          </div>
        </div>

        <section className="section-y">
          <div className="container-x">
            <p className="t-statement max-w-5xl">{cs.summary}</p>
            <div className="mt-16 grid gap-12 md:grid-cols-2 lg:mt-24 lg:gap-20">
              <div className="border-t border-ink/15 pt-7">
                <p className="eyebrow mb-4">01 · The brief</p>
                <h2 className="t-title mb-4">What the yard needed to solve</h2>
                <p className="text-[16px] leading-relaxed text-muted">{cs.challenge}</p>
              </div>
              <div className="border-t border-ink/15 pt-7">
                <p className="eyebrow mb-4">02 · The build</p>
                <h2 className="t-title mb-4">How our crew built it</h2>
                <p className="text-[16px] leading-relaxed text-muted">{cs.solution}</p>
              </div>
            </div>
            <Link href={`/blog/${cs.relatedBlogSlug}`} className="link-line mt-12">
              Read the design notes for this build <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
          </div>
        </section>

        <CaseStudyGallery photos={cs.gallery} title={cs.shortTitle} />

        <section className="bg-ink py-20 text-ivory sm:py-28 lg:py-32">
          <div className="container-x flex flex-col gap-14 lg:flex-row lg:gap-20">
            <div className="lg:w-[34%] lg:shrink-0">
              <p className="eyebrow-dark mb-5">{cs.shortTitle}</p>
              <h2 className="t-h2">
                Craft and <em>material details.</em>
              </h2>
              <ul className="mt-10 flex flex-wrap gap-2">
                {cs.scopeTags.map((tag) => (
                  <li key={tag} className="border border-ivory/25 px-3.5 py-2 text-xs text-[#D9D3C7]">
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
            <ol className="min-w-0 flex-1 border-t border-ivory/15">
              {cs.craftDetails.map((detail, i) => (
                <li key={detail} className="flex gap-6 border-b border-ivory/15 py-6">
                  <span className="font-heading text-xl text-bronze">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-heading text-[1.4rem] leading-snug sm:text-[1.75rem]">{detail}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section-y">
          <div className="container-x grid gap-14 lg:grid-cols-2 lg:gap-20">
            {relatedServices.length > 0 && (
              <div>
                <p className="eyebrow mb-5">Services in this build</p>
                <ul className="border-t border-ink/15">
                  {relatedServices.map((svc) => (
                    <li key={svc.slug} className="border-b border-ink/15">
                      <Link href={`/services/${svc.slug}`} className="group flex min-h-[44px] items-center justify-between gap-4 py-3.5">
                        <span className="font-heading text-[1.5rem] leading-tight">{svc.title}</span>
                        <ArrowRight className="h-4 w-4 text-bronze-ink transition-transform group-hover:translate-x-1" strokeWidth={1.5} />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div>
              <h2 className="eyebrow mb-5 font-sans">
                {projectArea
                  ? `Built in ${projectArea.name} · serving nearby Bay Area cities`
                  : "Bay Area cities where we build projects like this"}
              </h2>
              <div className="flex flex-wrap gap-2">
                {orderedAreas.map((area) => (
                  <Link
                    key={area.slug}
                    href={`/areas/${area.slug}`}
                    className={`inline-flex min-h-[40px] items-center border px-4 text-sm transition-colors ${
                      projectArea?.slug === area.slug ? "border-text bg-text text-ivory" : "border-ink/20 hover:border-text"
                    }`}
                  >
                    {area.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {next && next.slug !== cs.slug && (
          <section className="container-x pb-20 sm:pb-28 lg:pb-32">
            <Link href={`/portfolio/${next.slug}`} className="group flex flex-col gap-10 border-t border-ink/15 pt-10 lg:flex-row lg:items-center lg:gap-16">
              <div className="lg:basis-[40%]">
                <p className="eyebrow mb-5">Next project</p>
                <p className="t-h3">{next.shortTitle}</p>
                <p className="mt-5 line-clamp-3 max-w-md text-[15px] leading-relaxed text-muted">{next.summary}</p>
                <span className="link-line mt-8">
                  View project <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </span>
              </div>
              <div className="relative aspect-[16/10] overflow-hidden bg-sand lg:basis-[60%]">
                <Image
                  src={next.heroImage.src}
                  alt={next.heroImage.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                />
              </div>
            </Link>
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-2">
              {siblings.map((item) => (
                <Link key={item.slug} href={`/portfolio/${item.slug}`} className="text-[13px] text-muted underline-offset-4 hover:text-text hover:underline">
                  {item.shortTitle}
                </Link>
              ))}
              <Link href="/portfolio" className="text-[13px] font-semibold underline underline-offset-4">
                All portfolio work
              </Link>
            </div>
          </section>
        )}

        <ContactCTA
          title={`Picture something like this?`}
          subtitle="Book a free on-site design consultation. In the paid design phase we model your yard in 3D before construction starts on a fixed-price contract."
          defaultService={cs.defaultContactService}
          detailsPlaceholder={`Tell us what caught your eye in ${cs.shortTitle}, plus your city and how you want to use your yard.`}
        />
      </main>
      <Footer />
    </>
  );
}
