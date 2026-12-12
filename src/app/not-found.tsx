import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { services } from "@/lib/services";
import { areas } from "@/lib/areas";
import Image from "next/image";

export const metadata: Metadata = {
  // No robots directive here: Next already emits `noindex` for this route, and a
  // second meta robots tag would just be a duplicate.
  title: "Page Not Found | Visionable Landscaping",
};

export default function NotFound() {
  return (
    <>
      <Nav tone="dark" />
      <main id="main-content">
        <section className="relative flex min-h-[100svh] flex-col overflow-hidden bg-ink text-ivory">
          <Image
            src="/photos/services/steppers01.webp"
            alt="Concrete stepping pads leading across turf toward a garden studio"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[40%_50%]"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-ink/70" />
          <div className="container-x relative flex flex-1 flex-col items-center justify-center pb-20 pt-32 text-center">
            <p className="font-heading text-[8rem] font-light leading-[0.8] text-bronze sm:text-[12rem] lg:text-[15rem]">404</p>
            <h1 className="t-h2 mt-8">
              This path <em>leads nowhere.</em>
            </h1>
            <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-ivory/85">
              Tell us what you had in mind for your yard and we will point you at the right page — or
              just come out and look at it.
            </p>
            <div className="mt-10 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
              <Link href="/contact" className="btn-bronze">
                Book a design consultation <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>
              <Link href="/" className="btn-ghost">
                Back to home
              </Link>
            </div>
            <nav aria-label="Popular pages" className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-1 text-[13px] tracking-[0.04em] text-ivory/80">
              <Link href="/portfolio" className="inline-flex min-h-[44px] items-center hover:text-ivory">See the work</Link>
              <Link href="/services" className="inline-flex min-h-[44px] items-center hover:text-ivory">Services</Link>
              <Link href="/areas" className="inline-flex min-h-[44px] items-center hover:text-ivory">Service areas</Link>
              <Link href="/blog" className="inline-flex min-h-[44px] items-center hover:text-ivory">Journal</Link>
            </nav>
          </div>
        </section>
        <section className="container-x section-y grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="eyebrow mb-5">Services</p>
            <ul className="border-t border-ink/15">
              {services.map((s) => (
                <li key={s.slug} className="border-b border-ink/15">
                  <Link href={`/services/${s.slug}`} className="flex min-h-[44px] items-center justify-between py-3 font-heading text-[1.4rem] hover:text-bronze-ink">
                    {s.title}
                    <ArrowRight className="h-4 w-4 text-bronze-ink" strokeWidth={1.5} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow mb-5">Where we build</p>
            <ul className="border-t border-ink/15">
              {areas.map((a) => (
                <li key={a.slug} className="border-b border-ink/15">
                  <Link href={`/areas/${a.slug}`} className="flex min-h-[44px] items-center justify-between py-3 font-heading text-[1.4rem] hover:text-bronze-ink">
                    {a.name}
                    <ArrowRight className="h-4 w-4 text-bronze-ink" strokeWidth={1.5} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
