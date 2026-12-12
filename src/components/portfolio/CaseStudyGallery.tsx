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
    <section className="pb-20 sm:pb-28 lg:pb-36">
      <div className="container-x">
        <div className="mb-10 flex flex-col gap-3 border-t border-ink/15 pt-6 sm:flex-row sm:items-baseline sm:justify-between">
          <div>
            <h2 className="eyebrow">Detail views · {title}</h2>
          </div>
          <p className="text-[13px] text-muted">
            Click any photograph to inspect full size.
          </p>
        </div>

        <ul className="grid gap-x-6 gap-y-10 md:grid-cols-2">
          {photos.map((photo, index) => (
            <li
              key={photo.src}
              className={`group ${
                index === 0 ? "md:col-span-2" : ""
              }`}
            >
              <button
                type="button"
                onClick={() => setActive(photo)}
                aria-label={`View larger photo: ${photo.caption}`}
                className="block w-full cursor-zoom-in text-left"
              >
                <div
                  className={`relative overflow-hidden bg-sand ${
                    index === 0 ? "aspect-[4/3] md:aspect-[21/10]" : "aspect-[4/5]"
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
                    className="absolute bottom-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-ink/60 text-ivory opacity-0 transition-opacity group-hover:opacity-100"
                  >
                    <ZoomIn className="h-4 w-4" strokeWidth={1.5} />
                  </span>
                </div>
                <p className="pt-3 text-[13px] leading-snug text-muted">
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
        className="absolute inset-0 bg-ink/90 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-5xl overflow-hidden bg-ink">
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
        <div className="flex flex-col gap-3 bg-ink px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <p id="case-study-lightbox-title" className="font-heading text-xl text-ivory">
            {photo.caption}
          </p>
          <a
            href="#contact"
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
