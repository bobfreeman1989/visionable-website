import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ChevronRight, Star } from "lucide-react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import PageHero from "@/components/sections/PageHero";
import ContactCTA from "@/components/ContactCTA";
import { ReviewsCatalog } from "@/components/reviews/ReviewsCatalog";
import { heroForService } from "@/content/gallery";
import { testimonialReviews } from "@/content/testimonials";
import {
  reviewCounts,
  reviewPlatforms,
  reviewsVerifiedLabel,
  verifiedCredentials,
} from "@/content/reviews";

const BASE_URL = "https://visionablelandscaping.com";

export const metadata: Metadata = {
  title: "Client Reviews & Verified Credentials | Visionable Landscaping",
  description: `Read verified homeowner reviews from Google (${reviewCounts.google}) and Yelp (${reviewCounts.yelp}), plus CSLB #1101860, Techo-Pro and NDS verification links.`,
  openGraph: {
    title: "Client Reviews & Verified Credentials | Visionable Landscaping",
    description: `Rated 5.0 on Google (${reviewCounts.google}) and Yelp (${reviewCounts.yelp}). Read verbatim homeowner reviews and verify our credentials directly.`,
    url: `${BASE_URL}/reviews`,
    images: [{ url: heroForService("complete-backyard-remodel").src }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Client Reviews & Verified Credentials | Visionable Landscaping",
    description: `5.0 on Google (${reviewCounts.google}) and Yelp (${reviewCounts.yelp}). Verbatim reviews and direct license verification.`,
    images: [heroForService("complete-backyard-remodel").src],
  },
  alternates: { canonical: "/reviews" },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
    { "@type": "ListItem", position: 2, name: "Reviews", item: `${BASE_URL}/reviews` },
  ],
};

export default function ReviewsPage() {
  const heroPhoto = heroForService("complete-backyard-remodel");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Nav />
      <main id="main-content" className="pt-16">
        <PageHero
          eyebrow="Public reviews &amp; credentials"
          title="Our reputation lives in public"
          lede="Every review below is quoted word for word from Google and Yelp. Follow the direct platform links to check live totals, or verify our California C-27 license and trade certifications."
          image={{ src: heroPhoto.src, alt: heroPhoto.alt }}
          ctaHref="#contact"
          above={
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-1.5 text-sm text-white/75 mb-5"
            >
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="text-white font-medium">Reviews</span>
            </nav>
          }
          facts={[
            { label: "Google", value: `5.0 (${reviewCounts.google})` },
            { label: "Yelp", value: `5.0 (${reviewCounts.yelp})` },
            { label: "License", value: "CSLB #1101860" },
            { label: "Counts verified", value: "Oct 23, 2026" },
          ]}
        />

        {/* Public Review Ledger: clean typeset list, no third-party logo soup */}
        <section className="py-14 md:py-16 bg-background">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary mb-2">
                Review ledger
              </p>
              <h2 className="text-3xl md:text-4xl text-stone-900 mb-3">
                Verify our ratings on the platforms themselves
              </h2>
              <p className="text-stone-600 max-w-2xl">
                We keep platform totals separate rather than combining them into a single
                number neither site shows.
              </p>
            </div>

            <ul className="border-t border-stone-200 divide-y divide-stone-200">
              {reviewPlatforms.map((item) => (
                <li
                  key={item.id}
                  className="py-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-heading text-2xl text-stone-900">
                        {item.platform}
                      </span>
                      <span
                        className="inline-flex items-center gap-1"
                        aria-label={`${item.rating} out of 5 stars`}
                      >
                        {[0, 1, 2, 3, 4].map((i) => (
                          <Star
                            key={i}
                            className="w-4 h-4 fill-accent-dark text-accent-dark"
                            strokeWidth={1}
                            aria-hidden="true"
                          />
                        ))}
                      </span>
                      <span className="text-sm font-semibold text-stone-900">
                        {item.rating}
                      </span>
                      <span className="rounded-full bg-[#EDF3EE] px-3 py-0.5 text-xs font-semibold text-primary">
                        {item.count} reviews
                      </span>
                    </div>
                    <p className="text-sm text-stone-500 mt-1">{item.note}</p>
                  </div>

                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline shrink-0"
                  >
                    Verify on {item.platform}
                    <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
                  </a>
                </li>
              ))}
            </ul>

            <p className="mt-5 text-xs text-stone-500 leading-relaxed">
              Every quote below is copied verbatim from Google and Yelp. Counts were last
              verified {reviewsVerifiedLabel}; follow the links above for live platform
              totals.
            </p>
          </div>
        </section>

        <ReviewsCatalog reviews={testimonialReviews} />

        {/* Verified Credentials */}
        <section className="py-14 md:py-16 bg-background border-t border-stone-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-9">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary mb-2">
                Credentials &amp; licensing
              </p>
              <h2 className="text-3xl md:text-4xl text-stone-900 mb-3">
                Verify our license and trade certifications
              </h2>
              <p className="text-stone-600 max-w-2xl">
                Before anyone breaks ground in your yard, you can check our active license
                and manufacturer certifications directly.
              </p>
            </div>

            <ul className="grid gap-5 md:grid-cols-3">
              {verifiedCredentials.map((cred) => (
                <li
                  key={cred.title}
                  className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-stone-200 bg-white transition-[transform,box-shadow,border-color] hover:-translate-y-1 hover:shadow-lg hover:border-primary/30"
                >
                  <div>
                    <span
                      aria-hidden="true"
                      className="block h-0.5 w-full bg-primary origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
                    />
                    <div className="p-7">
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary mb-2">
                        {cred.label}
                      </p>
                      <h3 className="text-2xl text-stone-900 mb-3">{cred.title}</h3>
                      <p className="text-sm text-stone-600 leading-relaxed">
                        {cred.description}
                      </p>
                    </div>
                  </div>
                  <div className="px-7 pb-6">
                    <a
                      href={cred.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                    >
                      {cred.linkLabel}
                      <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <ContactCTA
          title="Book your free design consultation"
          subtitle="Meet the team behind the work. We walk your yard for free, then show you the full design in 3D during the paid design phase before anything is built."
        />
      </main>
      <Footer />
    </>
  );
}
