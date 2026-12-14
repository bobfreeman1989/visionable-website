import Image from "next/image";
import Link from "next/link";
import { areas } from "@/lib/areas";
import { services } from "@/lib/services";
import PhoneLink from "@/components/PhoneLink";

const exploreLinks = [
  { label: "Portfolio", href: "/portfolio" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Reviews", href: "/reviews" },
  { label: "Blog", href: "/blog" },
  { label: "Service areas", href: "/areas" },
  { label: "Contact", href: "/contact" },
];

// Every service and city is linked from every page: this footer is the
// site-wide internal-link matrix the nav no longer carries.
export default function Footer() {
  return (
    <footer className="bg-ink text-ivory">
      <div className="container-x pb-10 pt-20 lg:pt-28">
        <div className="flex flex-col gap-14 lg:flex-row lg:justify-between">
          <div className="max-w-sm">
            <Image
              src="/logo-white.png"
              alt="Visionable Landscaping"
              width={520}
              height={116}
              className="h-11 w-auto brightness-110 contrast-110"
            />
            <p className="mt-8 font-heading text-2xl italic leading-snug text-[#D9D3C7]">We make it Visionable.</p>
            <p className="mt-4 text-sm leading-relaxed text-muted-dark">
              Outdoor living, designed in 3D and built by our own crew across the Bay Area.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-10 gap-y-12 sm:grid-cols-4 lg:gap-x-16">
            <div>
              <p className="eyebrow-dark mb-5">Contact</p>
              <ul className="space-y-2 text-sm text-[#D9D3C7]">
                <li>
                  <PhoneLink location="footer" className="hover:text-bronze">(510) 755-5616</PhoneLink>
                </li>
                <li>Mon–Fri, 7:30 AM–5 PM</li>
                <li>
                  <a href="mailto:info@visionablelandscaping.com" className="break-all hover:text-bronze">
                    info@visionablelandscaping.com
                  </a>
                </li>
                <li>581 Emerson St, Fremont, CA 94539</li>
                <li>
                  <a href="https://www.instagram.com/visionablelandscaping/" target="_blank" rel="noopener noreferrer" className="hover:text-bronze">
                    Instagram
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <p className="eyebrow-dark mb-5">Explore</p>
              <ul className="space-y-2 text-sm text-[#D9D3C7]">
                {exploreLinks.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="hover:text-bronze">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow-dark mb-5">
                <Link href="/services" className="hover:text-ivory">Services</Link>
              </p>
              <ul className="space-y-2 text-sm text-[#D9D3C7]">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}`} className="hover:text-bronze">{s.title}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow-dark mb-5">
                <Link href="/areas" className="hover:text-ivory">Where we build</Link>
              </p>
              <ul className="space-y-2 text-sm text-[#D9D3C7]">
                {areas.map((a) => (
                  <li key={a.slug}>
                    <Link href={`/areas/${a.slug}`} className="hover:text-bronze">{a.name}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-3 border-t border-ivory/15 pt-6 text-xs leading-relaxed text-muted-dark sm:flex-row sm:justify-between">
          <p>CSLB #1101860 · Techo-Bloc certified Techo-Pro · NDS certified drainage contractor</p>
          <p className="flex flex-wrap gap-x-5 gap-y-1">
            <a href="https://www.google.com/maps/search/?api=1&query=Visionable+Landscaping+Fremont+CA" target="_blank" rel="noopener noreferrer" className="hover:text-ivory">
              Google reviews
            </a>
            <a href="https://www.yelp.com/biz/visionable-landscaping-fremont" target="_blank" rel="noopener noreferrer" className="hover:text-ivory">
              Yelp reviews
            </a>
            <span>&copy; {new Date().getFullYear()} Visionable Landscaping</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
