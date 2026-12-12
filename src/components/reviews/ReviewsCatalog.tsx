"use client";
import { useMemo, useState } from "react";
import { Star } from "lucide-react";
import type { TestimonialReview } from "@/content/testimonials";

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
    <section className="section-y">
      <div className="container-x">
        <div className="mb-12 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="eyebrow mb-5">Homeowner words</p>
            <h2 className="t-h2">
              Word <em>for word.</em>
            </h2>
            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-muted">
              Every quote is copied verbatim from Google or Yelp, with no edits or rewording. Names
              are shortened to first name and initial; &ldquo;&hellip;&rdquo; marks a trimmed passage.
            </p>
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter reviews by platform">
            {options.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => setFilter(opt)}
                aria-pressed={filter === opt}
                className={`min-h-[44px] border px-5 text-sm transition-colors ${
                  filter === opt ? "border-text bg-text text-ivory" : "border-ink/25 text-text hover:border-text"
                }`}
              >
                {opt} ({counts[opt]})
              </button>
            ))}
          </div>
        </div>

        <ul className="columns-1 gap-16 md:columns-2">
          {filtered.map((review) => (
            <li key={`${review.name}-${review.source}`} className="mb-0 break-inside-avoid border-t border-ink/15 py-10">
              <span className="flex gap-0.5 text-bronze-ink" aria-label="5 out of 5 stars">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-current" strokeWidth={1} aria-hidden="true" />
                ))}
              </span>
              <blockquote className="mt-5 font-heading text-[1.35rem] leading-[1.45] sm:text-[1.5rem]">
                &ldquo;{review.text}&rdquo;
              </blockquote>
              <p className="mt-5 flex flex-wrap justify-between gap-x-4 gap-y-1 text-[13px]">
                <span>
                  <span className="font-semibold">{review.name}</span>
                  <span className="text-muted">
                    {" "}
                    — {review.project}
                    {review.location ? `, ${review.location}` : ""}
                  </span>
                </span>
                <span className="text-muted">{review.source}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
