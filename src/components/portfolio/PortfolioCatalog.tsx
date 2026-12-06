"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, MapPin, X } from "lucide-react";
import type { Photo, PortfolioProject } from "@/content/gallery";

const CATEGORIES = ["All", "Hardscaping", "Outdoor Living", "Landscaping"] as const;
const INITIAL_DETAILS = 12;

type LightboxItem = {
  src: string;
  alt: string;
  title: string;
  subtitle?: string;
};

interface PortfolioCatalogProps {
  projects: PortfolioProject[];
  details: Photo[];
}

export function PortfolioFeaturedGrid({ projects }: { projects: PortfolioProject[] }) {
  const [active, setActive] = useState<(typeof CATEGORIES)[number]>("All");
  const [lightbox, setLightbox] = useState<LightboxItem | null>(null);

  const filtered = useMemo(
    () => (active === "All" ? projects : projects.filter((p) => p.category === active)),
    [active, projects]
  );

  return (
    <section className="py-14 md:py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="text-3xl md:text-4xl text-stone-900 mb-3">Featured projects</h2>
            <p className="text-stone-600 max-w-2xl">
              Completed hardscaping, outdoor living rooms, and low-maintenance landscapes. Click
              any project to view full size.
            </p>
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActive(cat)}
                aria-pressed={active === cat}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-colors ${
                  active === cat
                    ? "bg-primary text-white shadow-md"
                    : "bg-white text-stone-600 border border-stone-200 hover:border-primary hover:text-primary"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <li
              key={project.id}
              className="group overflow-hidden rounded-2xl border border-stone-200 bg-white transition-[transform,box-shadow,border-color] hover:-translate-y-1 hover:shadow-lg hover:border-primary/30"
            >
              <button
                type="button"
                onClick={() =>
                  setLightbox({
                    src: project.src,
                    alt: project.alt,
                    title: project.title,
                    subtitle: `${project.location}, CA · ${project.category}`,
                  })
                }
                aria-label={`View larger photo: ${project.title}, ${project.location}`}
                className="block w-full text-left cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={project.src}
                    alt={project.alt}
                    fill
                    quality={78}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary mb-1">
                    {project.category}
                  </p>
                  <h3 className="text-lg text-stone-900 mb-1 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="inline-flex items-center gap-1 text-sm text-stone-500">
                    <MapPin className="w-3.5 h-3.5" strokeWidth={1.5} />
                    {project.location}, CA
                  </p>
                </div>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {lightbox && <SimpleLightbox item={lightbox} onClose={() => setLightbox(null)} />}
    </section>
  );
}

export function PortfolioDetailsGrid({ details }: Pick<PortfolioCatalogProps, "details">) {
  const [expanded, setExpanded] = useState(false);
  const [lightbox, setLightbox] = useState<LightboxItem | null>(null);

  const visible = expanded ? details : details.slice(0, INITIAL_DETAILS);
  const remaining = Math.max(0, details.length - INITIAL_DETAILS);

  return (
    <section className="py-14 md:py-16 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl text-stone-900 mb-3">Details and finishes</h2>
        <p className="text-stone-600 max-w-2xl mb-9">
          Seat walls, water features, lighting, benches and planting — the parts of a build that
          decide whether a yard reads as finished or as assembled.
        </p>

        <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          {visible.map((photo) => (
            <li
              key={photo.src}
              className="group overflow-hidden rounded-xl border border-stone-200/80 bg-white transition-[transform,box-shadow,border-color] hover:-translate-y-0.5 hover:shadow-md hover:border-primary/30"
            >
              <button
                type="button"
                onClick={() =>
                  setLightbox({
                    src: photo.src,
                    alt: photo.alt,
                    title: photo.caption,
                  })
                }
                aria-label={`View larger photo: ${photo.caption}`}
                className="block w-full text-left cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    quality={78}
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <p className="px-3 py-2.5 text-xs text-stone-600 leading-snug">{photo.caption}</p>
              </button>
            </li>
          ))}
        </ul>

        {remaining > 0 && (
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              aria-expanded={expanded}
              className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-6 py-3 text-sm font-semibold text-stone-700 hover:border-primary hover:text-primary transition-colors"
            >
              {expanded ? "Show fewer detail photos" : `Show all ${details.length} detail photos`}
            </button>
          </div>
        )}
      </div>

      {lightbox && <SimpleLightbox item={lightbox} onClose={() => setLightbox(null)} />}
    </section>
  );
}

function SimpleLightbox({ item, onClose }: { item: LightboxItem; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const trigger = document.activeElement as HTMLElement | null;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      trigger?.focus({ preventScroll: true });
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="portfolio-catalog-lightbox-title"
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-8"
    >
      <div
        className="absolute inset-0 bg-stone-950/85 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-4xl overflow-hidden rounded-2xl bg-stone-900 shadow-2xl">
        <div className="relative aspect-[4/3] w-full max-h-[72vh]">
          <Image
            src={item.src}
            alt={item.alt}
            fill
            quality={85}
            loading="eager"
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-contain"
          />
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between bg-stone-950/90 px-5 py-4 sm:px-7">
          <div>
            <h3 id="portfolio-catalog-lightbox-title" className="text-white text-lg sm:text-xl">
              {item.title}
            </h3>
            {item.subtitle && <p className="text-white/70 text-sm mt-0.5">{item.subtitle}</p>}
          </div>
          <a
            href="#contact"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-light hover:underline shrink-0"
          >
            Ask about a similar build
            <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
          </a>
        </div>
      </div>
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label="Close photo"
        className="fixed top-4 right-4 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <X className="h-5 w-5" strokeWidth={1.5} />
      </button>
    </div>
  );
}
