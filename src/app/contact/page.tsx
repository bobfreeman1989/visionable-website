import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import PhoneLink from "@/components/PhoneLink";
import ContactCTA from "@/components/ContactCTA";
import Accordion from "@/components/sections/Accordion";
import { areas } from "@/lib/areas";
import { services } from "@/lib/services";
import { heroForService } from "@/content/gallery";
import { SectionHead } from "@/components/sections/CtaSections";

const BASE_URL = "https://visionablelandscaping.com";

export const metadata: Metadata = {
  title: "Contact Visionable Landscaping | Fremont, CA | (510) 755-5616",
  description:
    "Book a free Bay Area landscape design consultation. Call (510) 755-5616, email info@visionablelandscaping.com, or share your project details online.",
  openGraph: {
    title: "Contact Visionable Landscaping | Fremont, CA",
    description:
      "Free design consultation. Call (510) 755-5616 or send your project details — we reply within 24 hours.",
    url: `${BASE_URL}/contact`,
    images: [{ url: heroForService("landscape-design").src }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Visionable Landscaping | Fremont, CA",
    description:
      "Free design consultation. Call (510) 755-5616 — we reply within 24 hours.",
    images: [heroForService("landscape-design").src],
  },
  alternates: { canonical: "/contact" },
};

/**
 * ContactPage rather than a second LocalBusiness. The business entity is
 * declared once in the root layout under `#business`; this page points at it so
 * the two do not compete as separate organisations in the knowledge graph.
 */
const contactPageSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "@id": `${BASE_URL}/contact#page`,
  url: `${BASE_URL}/contact`,
  name: "Contact Visionable Landscaping",
  description:
    "Contact details, service area, and consultation booking for Visionable Landscaping in Fremont, CA.",
  mainEntity: { "@id": `${BASE_URL}/#business` },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
    { "@type": "ListItem", position: 2, name: "Contact", item: `${BASE_URL}/contact` },
  ],
};

const contactFaqs = [
  {
    q: "How quickly will you get back to me?",
    a: "Within 24 hours on business days. If you call (510) 755-5616 between 7:30 AM and 5:00 PM Monday to Friday, you will usually reach us directly.",
  },
  {
    q: "Is the consultation really free?",
    a: "Yes. We visit the property, take measurements and talk through how you want to use the space at no cost. 3D renderings are part of the paid design phase, so you see the yard before anything is built.",
  },
  {
    q: "What should I have ready before the consultation?",
    a: "Nothing formal. Photos of the space and a rough sense of your budget range help, but most clients start with just a vague idea of wanting to use their yard more. Figuring out the rest is what the consultation is for.",
  },
  {
    q: "Do you charge for travel outside Fremont?",
    a: "No. Consultations anywhere in our Bay Area service area are free.",
  },
];

const contactFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: contactFaqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const DETAILS = [
  {
    label: "Phone",
    value: "(510) 755-5616",
    href: "tel:+15107555616",
    sub: "Mon–Fri, 7:30 AM – 5:00 PM",
  },
  {
    label: "Email",
    value: "info@visionablelandscaping.com",
    href: "mailto:info@visionablelandscaping.com",
    sub: "We reply within 24 hours",
  },
  {
    label: "Office",
    value: "581 Emerson St, Fremont, CA 94539",
    href: "https://www.google.com/maps/search/?api=1&query=581+Emerson+St+Fremont+CA+94539",
    sub: "Alameda County",
  },
  {
    label: "Site visits",
    value: "7 days a week",
    sub: "Evenings by appointment",
  },
];

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactFaqSchema) }}
      />
      <Nav />
      <main id="main-content">
        <h1 className="sr-only">Contact Visionable Landscaping</h1>
        {/* The form is the page: no hero in front of it. */}
        <ContactCTA
          title="Begin with a conversation."
          subtitle="The on-site visit is free. We walk your property, talk through how you want to live outdoors, and take measurements. 3D renderings come in the paid design phase, before anything is built."
          showContactCards={false}
        />

        <section className="bg-sand">
          <div className="container-x py-20 sm:py-28 lg:py-32">
            <SectionHead
              eyebrow="How to reach us"
              title={
                <>
                  Our own crew, <em>based in Fremont.</em>
                </>
              }
              note="The fastest route is the phone during business hours; everything else we answer the same or next day."
            />
            <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {DETAILS.map(({ label, value, href, sub }) => {
                const body = (
                  <>
                    <span className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">{label}</span>
                    <span className="block break-words font-heading text-[1.6rem] leading-tight">{value}</span>
                    <span className="mt-1 block text-[13px] text-muted">{sub}</span>
                  </>
                );
                return (
                  <li key={label} className="border-t border-ink/15 pt-6">
                    {href?.startsWith("tel:") ? (
                      <PhoneLink location="contact_details" className="block hover:text-bronze-ink">
                        {body}
                      </PhoneLink>
                    ) : href ? (
                      <a href={href} className="block hover:text-bronze-ink">
                        {body}
                      </a>
                    ) : (
                      <div>{body}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <section className="section-y">
          <div className="container-x flex flex-col gap-12 lg:flex-row lg:gap-20">
            <div className="lg:w-[34%] lg:shrink-0">
              <p className="eyebrow mb-5">Questions</p>
              <h2 className="t-h2">
                Before you <em>get in touch.</em>
              </h2>
            </div>
            <div className="min-w-0 flex-1">
              <Accordion items={contactFaqs.map((f) => ({ q: f.q, a: f.a }))} idPrefix="contact-faq" />
            </div>
          </div>
        </section>

        <section className="container-x pb-20 sm:pb-28">
          <div className="grid gap-12 border-t border-ink/15 pt-10 lg:grid-cols-2 lg:gap-20">
            <div>
              <p className="eyebrow mb-5">Where we work</p>
              <p className="font-heading text-2xl font-light leading-[1.5] lg:text-[1.9rem]">
                {areas.map((area, i) => (
                  <span key={area.slug}>
                    <Link href={`/areas/${area.slug}`} className="hover:text-bronze-ink">
                      {area.name}
                    </Link>
                    {i < areas.length - 1 && <span className="mx-2.5 text-ink/25" aria-hidden="true">/</span>}
                  </span>
                ))}
              </p>
              <p className="mt-4 text-[13px] text-muted">Not listed? Call anyway — we cover more of the Bay Area than we have pages for.</p>
            </div>
            <div>
              <p className="eyebrow mb-5">What we can quote</p>
              <p className="font-heading text-2xl font-light leading-[1.5] lg:text-[1.9rem]">
                {services.map((service, i) => (
                  <span key={service.slug}>
                    <Link href={`/services/${service.slug}`} className="hover:text-bronze-ink">
                      {service.title}
                    </Link>
                    {i < services.length - 1 && <span className="mx-2.5 text-ink/25" aria-hidden="true">/</span>}
                  </span>
                ))}
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
