"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, X, ZoomIn } from "lucide-react";
import type { CaseStudyPhoto } from "@/content/case-studies";

export function CaseStudyGallery({
  photos,
  title,
}: {
  photos: CaseStudyPhoto[];
  title: string;
}) {
  const [active, setActive] = useState<CaseStudyPhoto | null>(null);

  return (
    <section className="py-14 md:py-16 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-9 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary mb-2">
              Project gallery
            </p>
            <h2 className="text-3xl md:text-4xl text-stone-900">
              Detail views from {title}
            </h2>
          </div>
          <p className="text-sm text-stone-500">
            Click any photograph to inspect full size.
          </p>
        </div>

        <ul className="grid gap-5 md:grid-cols-2">
          {photos.map((photo, index) => (
            <li
              key={photo.src}
              className={`group overflow-hidden rounded-2xl border border-stone-200 bg-white transition-[transform,box-shadow,border-color] hover:-translate-y-1 hover:shadow-lg hover:border-primary/30 ${
                index === 0 ? "md:col-span-2" : ""
              }`}
            >
              <button
                type="button"
                onClick={() => setActive(photo)}
                aria-label={`View larger photo: ${photo.caption}`}
                className="block w-full text-left cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
              >
                <div
                  className={`relative overflow-hidden bg-stone-100 ${
                    index === 0 ? "aspect-[16/10]" : "aspect-[4/3]"
                  }`}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    quality={82}
                    sizes={
                      index === 0
                        ? "(max-width: 1024px) 100vw, 1200px"
                        : "(max-width: 768px) 100vw, 50vw"
                    }
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-stone-950/60 text-white opacity-0 transition-opacity group-hover:opacity-100"
                  >
                    <ZoomIn className="h-4 w-4" strokeWidth={1.5} />
                  </span>
                </div>
                <p className="px-5 py-3.5 text-sm text-stone-600 leading-snug">
                  {photo.caption}
                </p>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {active && (
        <CaseStudyLightbox photo={active} onClose={() => setActive(null)} />
      )}
    </section>
  );
}

function CaseStudyLightbox({
  photo,
  onClose,
}: {
  photo: CaseStudyPhoto;
  onClose: () => void;
}) {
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
      aria-labelledby="case-study-lightbox-title"
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-8"
    >
      <div
        className="absolute inset-0 bg-stone-950/85 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-5xl overflow-hidden rounded-2xl bg-stone-900 shadow-2xl">
        <div className="relative aspect-[4/3] w-full max-h-[75vh]">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            quality={85}
            loading="eager"
            sizes="(max-width: 1024px) 100vw, 1100px"
            className="object-contain"
          />
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between bg-stone-950/90 px-5 py-4 sm:px-7">
          <p id="case-study-lightbox-title" className="text-white text-base sm:text-lg">
            {photo.caption}
          </p>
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
