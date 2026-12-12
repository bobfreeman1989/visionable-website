import type { Metadata } from "next";
import { ArrowUpRight, Star } from "lucide-react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ContactCTA from "@/components/ContactCTA";
import { ReviewsCatalog } from "@/components/reviews/ReviewsCatalog";
import { testimonialReviews } from "@/content/testimonials";
import {
  reviewCounts,
  reviewPlatforms,
  reviewsVerifiedLabel,
  verifiedCredentials,
} from "@/content/reviews";
import PageHeader from "@/components/sections/PageHeader";
import { heroForService } from "@/content/gallery";
import { SectionHead } from "@/components/sections/CtaSections";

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
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Nav />
      <main id="main-content">
        <PageHeader
          eyebrow="Public reviews & credentials"
          crumbs={[{ label: "Home", href: "/" }, { label: "Reviews" }]}
          title={
            <>
              Our reputation <em>lives in public.</em>
            </>
          }
          lede="Every review below is quoted word for word from Google and Yelp. Follow the platform links to check live totals, or verify our California C-27 license and trade certifications."
        >
          <ul className="mt-16 grid gap-x-16 sm:grid-cols-2">
            {reviewPlatforms.map((item) => (
              <li key={item.id} className="border-t border-ink/15 py-8">
                <a href={item.url} target="_blank" rel="noopener noreferrer" className="group flex flex-col gap-3">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">{item.platform}</span>
                  <span className="flex items-baseline gap-5">
                    <span className="font-heading text-[5.5rem] font-light leading-[0.85] sm:text-[7rem]">{item.rating}</span>
                    <span className="flex gap-0.5 text-bronze-ink" aria-label={`${item.rating} out of 5 stars`}>
                      {[0, 1, 2, 3, 4].map((i) => (
                        <Star key={i} className="h-4 w-4 fill-current" strokeWidth={1} aria-hidden="true" />
                      ))}
                    </span>
                  </span>
                  <span className="text-[15px] text-muted">
                    {item.count} reviews ·{" "}
                    <span className="inline-flex items-center gap-1 border-b border-text text-text">
                      Verify on {item.platform} <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <p className="text-[13px] text-muted">
            We keep platform totals separate rather than combining them into a number neither site
            shows. Counts last verified {reviewsVerifiedLabel}.
          </p>
        </PageHeader>

        <section className="container-x pb-6">
          <blockquote className="max-w-5xl border-t border-ink/15 pt-16">
            <p className="t-h2">
              &ldquo;There is a curved paved path in my design&hellip; Bob&rsquo;s team did it very well, and{" "}
              <em>several of my neighbors praised it highly.</em>&rdquo;
            </p>
            <footer className="mt-8 text-[13px] tracking-[0.04em] text-muted">
              Jing M. — Backyard with curved paver path · Yelp review
            </footer>
          </blockquote>
        </section>

        <ReviewsCatalog reviews={testimonialReviews} />

        <section className="bg-ink py-20 text-ivory sm:py-28 lg:py-32">
          <div className="container-x">
            <SectionHead
              dark
              eyebrow="Verified credentials"
              title={
                <>
                  Check us, <em>don&rsquo;t just trust us.</em>
                </>
              }
              note="Before anyone breaks ground in your yard, you can check our active license and manufacturer certifications directly."
            />
            <ul className="grid gap-12 md:grid-cols-3 md:gap-10">
              {verifiedCredentials.map((cred) => (
                <li key={cred.title} className="flex flex-col gap-4 border-t border-ivory/15 pt-7">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze">{cred.label}</p>
                  <h3 className="font-heading text-[2rem] font-normal leading-tight">{cred.title}</h3>
                  <p className="text-[15px] leading-relaxed text-body-dark">{cred.description}</p>
                  <a
                    href={cred.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-line mt-auto self-start text-ivory"
                  >
                    {cred.linkLabel} <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                  </a>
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
