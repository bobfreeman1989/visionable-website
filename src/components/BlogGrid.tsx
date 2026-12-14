"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

interface Post {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  category: string;
  coverImage: string;
  author: string;
  featured: boolean;
}

function formatDate(dateStr: string) {
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
}

export default function BlogGrid({ posts }: { posts: Post[] }) {
  const categories = ["All", ...Array.from(new Set(posts.map((p) => p.category)))];
  const [active, setActive] = useState("All");
  const featured = posts.find((p) => p.featured);
  const filtered = active === "All" ? posts : posts.filter((p) => p.category === active);
  const gridPosts = filtered.filter((p) => p.slug !== featured?.slug || active !== "All");

  return (
    <>
      <div
        role="group"
        aria-label="Filter articles"
        className="scrollbar-hide -mx-5 mb-12 flex gap-x-8 overflow-x-auto border-t border-ink/15 px-5 pt-4 text-[13px] font-medium tracking-[0.04em] sm:mx-0 sm:flex-wrap sm:px-0"
      >
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActive(cat)}
            aria-pressed={active === cat}
            className={`min-h-[44px] shrink-0 border-b transition-colors ${
              active === cat ? "border-text text-text" : "border-transparent text-muted hover:text-text"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {featured && active === "All" && (
        <Link href={`/blog/${featured.slug}`} className="group mb-20 flex flex-col bg-ink text-ivory lg:flex-row">
          <div className="relative aspect-[4/3] overflow-hidden lg:aspect-auto lg:min-h-[560px] lg:basis-[62%]">
            {featured.coverImage && (
              <Image
                src={featured.coverImage}
                alt={featured.title}
                fill
                className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                sizes="(max-width: 1024px) 100vw, 62vw"
              />
            )}
          </div>
          <div className="flex flex-col justify-between gap-8 p-7 sm:p-10 lg:basis-[38%] lg:p-12">
            <div>
              <p className="eyebrow-dark mb-5">Featured · {featured.category}</p>
              <h2 className="font-heading text-[2.1rem] font-light leading-[1.05] lg:text-5xl">{featured.title}</h2>
              <p className="mt-5 text-[15px] leading-relaxed text-body-dark">{featured.excerpt}</p>
            </div>
            <p className="text-[13px] text-muted-dark">
              {formatDate(featured.date)} · {featured.author}
            </p>
          </div>
        </Link>
      )}

      <div className="grid items-start gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
        {gridPosts.map((post, i) => (
          <Link key={post.slug} href={`/blog/${post.slug}`} className="group flex flex-col gap-4">
            <div className={`relative overflow-hidden bg-sand ${i % 3 === 0 ? "aspect-[4/5]" : "aspect-[4/3]"}`}>
              {post.coverImage && (
                <Image
                  src={post.coverImage}
                  alt={post.title}
                  fill
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              )}
            </div>
            <span className="flex justify-between gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
              <span>{post.category}</span>
              <span className="font-medium normal-case tracking-normal">{formatDate(post.date)}</span>
            </span>
            <h3 className="font-heading text-[1.75rem] font-normal leading-[1.15]">{post.title}</h3>
            <p className="line-clamp-3 text-[15px] leading-relaxed text-muted">{post.excerpt}</p>
          </Link>
        ))}
      </div>
      {gridPosts.length === 0 && <p className="py-12 text-center text-muted">No posts in this category yet.</p>}
    </>
  );
}
