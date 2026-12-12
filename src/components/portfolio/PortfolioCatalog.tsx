"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, X } from "lucide-react";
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
    <section className="section-y">
      <div className="container-x">
        <div className="mb-12 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow mb-5">Project gallery</p>
            <h2 className="t-h2">Built, <em>and photographed.</em></h2>
            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-muted">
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
                className={`min-h-[44px] border px-5 text-sm transition-colors ${
                  active === cat ? "border-text bg-text text-ivory" : "border-ink/25 text-text hover:border-text"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <ul className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-3">
          {filtered.map((project) => (
            <li
              key={project.id}
              className="group"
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
                className="block w-full cursor-zoom-in text-left"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-sand">
                  <Image
                    src={project.src}
                    alt={project.alt}
                    fill
                    quality={78}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />
                </div>
                <div className="pt-4">
                  <p className="mb-1.5 flex flex-wrap justify-between gap-x-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted sm:text-[11px]">
                    <span>{project.category}</span>
                    <span>{project.location}</span>
                  </p>
                  <h3 className="font-heading text-[1.2rem] font-normal leading-tight sm:text-[1.6rem]">
                    {project.title}
                  </h3>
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
    <section className="bg-ink py-20 text-ivory sm:py-28 lg:py-32">
      <div className="container-x">
        <h2 className="t-h2">Details, <em>up close.</em></h2>
        <p className="mb-12 mt-6 max-w-xl text-[15px] leading-relaxed text-body-dark">
          Seat walls, water features, lighting, benches and planting — the parts of a build that
          decide whether a yard reads as finished or as assembled.
        </p>

        <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          {visible.map((photo) => (
            <li
              key={photo.src}
              className="group"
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
                className="block w-full cursor-zoom-in text-left"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-moss">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    quality={78}
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <p className="pt-2.5 text-xs leading-snug text-muted-dark">{photo.caption}</p>
              </button>
            </li>
          ))}
        </ul>

        {remaining > 0 && (
          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              aria-expanded={expanded}
              className="btn-ghost"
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
        className="absolute inset-0 bg-ink/90 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-5xl overflow-hidden bg-ink">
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
        <div className="flex flex-col gap-3 bg-ink px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <div>
            <h3 id="portfolio-catalog-lightbox-title" className="font-heading text-2xl text-ivory">
              {item.title}
            </h3>
            {item.subtitle && <p className="mt-0.5 text-sm text-ivory/70">{item.subtitle}</p>}
          </div>
          <a
            href="/contact"
            onClick={onClose}
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-bronze hover:underline"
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
        className="fixed right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-ivory/10 text-ivory hover:bg-ivory/20"
      >
        <X className="h-5 w-5" strokeWidth={1.5} />
      </button>
    </div>
  );
}
