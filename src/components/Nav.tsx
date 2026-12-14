"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import PhoneLink from "@/components/PhoneLink";

const links = [
  { label: "Portfolio", href: "/portfolio" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Reviews", href: "/reviews" },
  { label: "Blog", href: "/blog" },
];

const leadCities = [
  { name: "Los Altos", slug: "los-altos" },
  { name: "Los Altos Hills", slug: "los-altos-hills" },
  { name: "Palo Alto", slug: "palo-alto" },
  { name: "Saratoga", slug: "saratoga" },
];

interface NavProps {
  /** "dark" floats over a photograph and turns solid once the page scrolls;
   *  "light" is a solid ivory bar from the start. */
  tone?: "dark" | "light";
}

/** Fixed bar. Over a photo hero it starts transparent with the white logo and
 *  settles into ivory once the hero is scrolled past, so the logo and links
 *  always sit on a ground they can be read on. */
export default function Nav({ tone = "light" }: NavProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const onDark = tone === "dark" && !scrolled;
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,color] duration-300 ${
          onDark
            ? "bg-gradient-to-b from-ink/55 to-transparent text-ivory border-b border-transparent"
            : "bg-ivory/95 backdrop-blur text-text border-b border-ink/10"
        }`}
      >
        <nav aria-label="Main" className="container-x flex h-[72px] items-center justify-between gap-6 lg:h-[84px]">
          <Link href="/" aria-label="Visionable Landscaping home" className="flex min-h-[44px] items-center">
            <Image
              src={onDark ? "/logo-white.png" : "/logo.png"}
              alt="Visionable Landscaping"
              width={onDark ? 520 : 360}
              height={onDark ? 116 : 81}
              priority
              className="h-8 w-auto lg:h-10"
            />
          </Link>

          <ul className="hidden items-center gap-9 text-[13px] font-medium tracking-[0.04em] lg:flex">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={isActive(l.href) ? "page" : undefined}
                  className={`border-b pb-1 transition-colors ${
                    isActive(l.href)
                      ? onDark
                        ? "border-bronze text-bronze"
                        : "border-bronze-ink text-bronze-ink"
                      : `border-transparent ${onDark ? "hover:text-bronze" : "hover:text-bronze-ink"}`
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-6 text-[13px] font-medium lg:flex">
            <PhoneLink location="nav_desktop" className="tracking-[0.04em] hover:opacity-80">
              (510) 755-5616
            </PhoneLink>
            <Link
              href="/contact"
              className={`inline-flex min-h-[44px] items-center px-5 text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors ${
                onDark ? "border border-ivory/50 hover:bg-ivory/10" : "bg-text text-ivory hover:bg-black"
              }`}
            >
              Book a consultation
            </Link>
          </div>

          <button
            type="button"
            className="-mr-2.5 inline-flex h-11 w-11 items-center justify-center lg:hidden"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <Menu className="h-6 w-6" strokeWidth={1.5} />
          </button>
        </nav>
      </header>

      {tone === "light" && <div aria-hidden="true" className="h-[72px] lg:h-[84px]" />}

      {open && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-ink text-ivory lg:hidden"
        >
          <div className="container-x flex h-[72px] shrink-0 items-center justify-between">
            <Link href="/" onClick={() => setOpen(false)} aria-label="Visionable Landscaping home" className="flex min-h-[44px] items-center">
              <Image src="/logo-white.png" alt="Visionable Landscaping" width={520} height={116} className="h-8 w-auto" />
            </Link>
            <button
              type="button"
              className="-mr-2.5 inline-flex h-11 w-11 items-center justify-center"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
            >
              <X className="h-6 w-6" strokeWidth={1.5} />
            </button>
          </div>
          <ul className="container-x mt-4 border-t border-ivory/15">
            {[{ label: "Home", href: "/" }, ...links, { label: "Contact", href: "/contact" }].map((l) => (
              <li key={l.href} className="border-b border-ivory/15">
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-[44px] items-center justify-between py-3 font-heading text-[2.5rem] font-light leading-tight"
                >
                  {l.label}
                  <ArrowRight className="h-5 w-5 text-bronze" strokeWidth={1.5} />
                </Link>
              </li>
            ))}
          </ul>
          <div className="container-x mt-8">
            <p className="eyebrow-dark mb-3">Where we build</p>
            <div className="flex flex-wrap gap-2">
              {leadCities.map((c) => (
                <Link
                  key={c.slug}
                  href={`/areas/${c.slug}`}
                  onClick={() => setOpen(false)}
                  className="inline-flex min-h-[40px] items-center border border-ivory/25 px-4 text-sm"
                >
                  {c.name}
                </Link>
              ))}
              <Link href="/areas" onClick={() => setOpen(false)} className="inline-flex min-h-[40px] items-center px-1 text-sm underline underline-offset-4">
                All areas
              </Link>
            </div>
          </div>
          <div className="container-x mt-auto flex flex-col gap-2.5 pb-8 pt-10">
            <Link href="/contact" onClick={() => setOpen(false)} className="btn-bronze w-full">
              Book a design consultation
            </Link>
            <PhoneLink location="nav_menu" className="btn-ghost w-full">
              Call (510) 755-5616
            </PhoneLink>
            <p className="mt-2 text-center text-xs text-muted-dark">Free on-site design visit · We reply within 24 hours</p>
          </div>
        </div>
      )}
    </>
  );
}
