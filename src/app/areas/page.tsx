import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { areas } from "@/lib/areas";
import { ratingShort } from "@/content/reviews";
import PageHeader from "@/components/sections/PageHeader";
import { CtaPlain } from "@/components/sections/CtaSections";

const BASE_URL = "https://visionablelandscaping.com";

export const metadata: Metadata = {
  title: "Bay Area Landscaping Service Areas | Visionable",
  description:
    "Landscape design-build in Los Altos, Los Altos Hills, Palo Alto, Saratoga, Los Gatos, Cupertino, Mountain View, Sunnyvale, San Jose and nearby Bay Area cities.",
  openGraph: {
    title: "Bay Area Landscaping Service Areas | Visionable",
    description:
      "Visionable Landscaping service areas across the Bay Area.",
    url: `${BASE_URL}/areas`,
  },
  alternates: {
    canonical: "/areas",
  },
};

const areasItemListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Visionable Landscaping Service Areas",
  itemListElement: areas.map((area, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: `Landscaping in ${area.name}, CA`,
    url: `${BASE_URL}/areas/${area.slug}`,
  })),
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
    { "@type": "ListItem", position: 2, name: "Areas", item: `${BASE_URL}/areas` },
  ],
};

export default function AreasIndexPage() {
  const lead = areas.slice(0, 4);
  const rest = areas.slice(4);
  const losAltos = areas.find((a) => a.slug === "los-altos");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(areasItemListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Nav />
      <main id="main-content">
        <PageHeader
          eyebrow="Service areas"
          crumbs={[{ label: "Home", href: "/" }, { label: "Service areas" }]}
          title={
            <>
              Landscaping across <em>the Bay&nbsp;Area.</em>
            </>
          }
          lede={
            <>
              Los Altos, Palo Alto, Saratoga and the cities around them. Our own crew and the same
              standard, wherever your yard is.
              <span className="mt-4 block text-[13px] tracking-[0.04em]">{ratingShort}</span>
            </>
          }
        />

        <section className="container-x pb-20 lg:pb-32">
          <div className="flex flex-col gap-14 lg:flex-row lg:gap-20">
            <ol className="min-w-0 flex-1 border-t border-ink/15">
              {lead.map((area, i) => (
                <li key={area.slug} className="border-b border-ink/15">
                  <Link href={`/areas/${area.slug}`} className="group flex min-h-[44px] items-center gap-5 py-7 sm:gap-8">
                    <span className="w-8 font-heading text-xl text-bronze-ink">{String(i + 1).padStart(2, "0")}</span>
                    <span className="flex-1">
                      <span className="block font-heading text-[2.6rem] font-light leading-none sm:text-6xl lg:text-[4.75rem]">
                        {area.name}
                      </span>
                      <span className="mt-2 block text-[13px] text-muted">{area.county} County</span>
                      <span className="mt-3 block max-w-xl text-[15px] leading-relaxed text-muted">{area.heroText}</span>
                    </span>
                    <ArrowRight className="h-6 w-6 text-bronze-ink transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.5} />
                  </Link>
                </li>
              ))}
            </ol>
            <figure className="lg:w-[36%] lg:shrink-0">
              <div className="relative aspect-[4/5] overflow-hidden bg-sand">
                <Image
                  src="/photos/before-after/case-1-after-1280.webp"
                  alt="Los Altos backyard with a white pergola lounge, composite deck and turf"
                  fill
                  sizes="(max-width: 1024px) 100vw, 36vw"
                  className="object-cover object-[50%_35%]"
                />
              </div>
              <figcaption className="mt-3 text-xs tracking-[0.06em] text-muted">
                {losAltos ? `${losAltos.name} — pergola lounge and composite deck` : "Pergola lounge and composite deck"}
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="bg-sand">
          <div className="container-x flex flex-col gap-12 py-20 sm:py-28 lg:flex-row lg:gap-20 lg:py-32">
            <div className="lg:w-[34%] lg:shrink-0">
              <p className="eyebrow mb-5">Also building in</p>
              <h2 className="t-h2">
                Nearby <em>cities.</em>
              </h2>
              <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-muted">
                Each city page covers the local rules we plan around, such as tree protection,
                setbacks and fence heights. Not listed? Call anyway.
              </p>
            </div>
            <ul className="grid min-w-0 flex-1 gap-x-12 border-t border-ink/15 sm:grid-cols-2">
              {rest.map((area) => (
                <li key={area.slug} className="border-b border-ink/15">
                  <Link href={`/areas/${area.slug}`} className="group block py-5">
                    <span className="flex min-h-[44px] items-baseline justify-between gap-4">
                      <span className="font-heading text-[1.9rem] leading-tight">{area.name}</span>
                      <span className="text-[13px] text-muted">{area.county} County</span>
                    </span>
                    <span className="block text-[14px] leading-relaxed text-muted">{area.heroText}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <CtaPlain
          title={
            <>
              Ready to talk <em>about your yard?</em>
            </>
          }
          text="Free design consultation anywhere in the Bay Area. No pressure, just a conversation."
        />
      </main>
      <Footer />
    </>
  );
}
