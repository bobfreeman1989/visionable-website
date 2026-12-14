import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { featuredReviews } from "@/content/testimonials";
import { ratingLong } from "@/content/reviews";

/** One quote set large, then the featured reviews word for word in a row the
 *  visitor can swipe. Every quote is verbatim from the platform named under it;
 *  the large one is a passage of Yu Z.'s review, trimmed with an ellipsis. */
export default function Testimonials() {
  return (
    <section id="testimonials" className="section-y scroll-mt-24">
      <div className="container-x">
        <p className="eyebrow mb-10">In their words</p>
        <blockquote className="max-w-5xl">
          <p className="t-h2">
            &ldquo;&hellip;everything looks clean, precise, and <em>just how we wanted it.</em>&rdquo;
          </p>
          <footer className="mt-8 text-[13px] tracking-[0.04em] text-muted">Yu Z. — Backyard remodel · Google review</footer>
        </blockquote>
      </div>

      <div className="container-x mt-20">
        <ul className="scrollbar-hide flex snap-x snap-mandatory gap-8 overflow-x-auto border-t border-ink/15 pt-12 lg:gap-12">
          {featuredReviews.map((r) => (
            <li key={r.name} className="flex w-[82%] max-w-[420px] shrink-0 snap-start sm:w-[420px] flex-col gap-5 sm:w-[440px]">
              <span className="flex gap-0.5 text-bronze-ink" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-current" strokeWidth={1} />
                ))}
              </span>
              <blockquote className="font-heading text-[1.3rem] leading-[1.45]">&ldquo;{r.text}&rdquo;</blockquote>
              <p className="mt-auto text-[13px]">
                <span className="font-semibold">{r.name}</span>
                <span className="text-muted"> — {r.project} · {r.source}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>

      <div className="container-x mt-14"><div className="flex flex-col gap-4 border-t border-ink/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-heading text-2xl">{ratingLong}</p>
        <Link href="/reviews" className="link-line self-start">
          Read every review <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
        </Link>
      </div></div>
    </section>
  );
}
