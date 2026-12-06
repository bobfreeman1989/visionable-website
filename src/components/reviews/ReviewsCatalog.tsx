"use client";

import { useMemo, useState } from "react";
import type { TestimonialReview } from "@/content/testimonials";
import { TestimonialCard } from "@/components/testimonials/TestimonialCard";

type PlatformFilter = "All" | "Google" | "Yelp";

export function ReviewsCatalog({ reviews }: { reviews: TestimonialReview[] }) {
  const [filter, setFilter] = useState<PlatformFilter>("All");

  const counts = useMemo(() => {
    const google = reviews.filter((r) => r.source.startsWith("Google")).length;
    const yelp = reviews.filter((r) => r.source.startsWith("Yelp")).length;
    return { All: reviews.length, Google: google, Yelp: yelp };
  }, [reviews]);

  const filtered = useMemo(() => {
    if (filter === "All") return reviews;
    return reviews.filter((r) => r.source.startsWith(filter));
  }, [filter, reviews]);

  const options: PlatformFilter[] = ["All", "Google", "Yelp"];

  return (
    <section className="py-14 md:py-16 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary mb-2">
              Homeowner words
            </p>
            <h2 className="text-3xl md:text-4xl text-stone-900 mb-3">
              Verbatim reviews, filterable by platform
            </h2>
            <p className="text-stone-600 max-w-2xl">
              Every quote below is copied verbatim from Google or Yelp, with no edits or
              rewording. &ldquo;&hellip;&rdquo; marks a trimmed passage.
            </p>
          </div>
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter reviews by platform"
          >
            {options.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => setFilter(opt)}
                aria-pressed={filter === opt}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-colors ${
                  filter === opt
                    ? "bg-primary text-white shadow-md"
                    : "bg-white text-stone-600 border border-stone-200 hover:border-primary hover:text-primary"
                }`}
              >
                {opt} ({counts[opt]})
              </button>
            ))}
          </div>
        </div>

        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((review) => (
            <li key={`${review.name}-${review.source}`} className="h-full">
              <TestimonialCard review={review} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
