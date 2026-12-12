import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { CtaImage } from "@/components/sections/CtaSections";
import RelatedCards from "@/components/sections/RelatedCards";
import { getBlogPost, getBlogPosts } from "@/lib/blog";
import { getServiceBySlug } from "@/lib/services";
import { heroForService } from "@/content/gallery";

export function generateStaticParams() {
  return getBlogPosts().map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const post = getBlogPost(params.slug);
  if (!post) return {};
  const url = `https://visionablelandscaping.com/blog/${params.slug}`;
  const seoTitle = post.title.length > 48 ? post.title : `${post.title} | Visionable`;
  return {
    title: seoTitle,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url,
      type: "article",
      ...(post.coverImage ? { images: [post.coverImage] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      ...(post.coverImage ? { images: [post.coverImage] } : { images: ["/og-image.jpg"] }),
    },
    alternates: { canonical: url },
  };
}


function formatDate(dateStr: string) {
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
}

export default function BlogPost({ params }: { params: { slug: string } }) {
  const post = getBlogPost(params.slug);
  if (!post) notFound();

  const allPosts = getBlogPosts();
  const others = allPosts.filter((p) => p.slug !== post.slug);
  const sameCategory = others.filter((p) => p.category === post.category);
  const fallbackPosts = others.filter((p) => p.category !== post.category);
  const related = [...sameCategory, ...fallbackPosts].slice(0, 3);

  // The services this post actually talks about, read back off the links in its
  // own body, so the card block below can never drift from the article.
  const mentionedSlugs = Array.from(
    new Set(Array.from(post.contentHtml.matchAll(/href="\/services\/([a-z-]+)"/g), (m) => m[1]))
  );
  const mentionedServices = mentionedSlugs
    .map((slug) => getServiceBySlug(slug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s))
    .slice(0, 3);
  const url = `https://visionablelandscaping.com/blog/${post.slug}`;
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: post.coverImage ? `https://visionablelandscaping.com${post.coverImage}` : "https://visionablelandscaping.com/og-image.jpg",
    datePublished: post.date,
    // Only claim a revision when the body actually changed; a dateModified that
    // just mirrors publication tells Google nothing and hides real refreshes.
    dateModified: post.updated || post.date,
    // A post signed by Kun Huang credits him as a Person; team posts credit
    // the business entity from the root layout.
    author:
      post.author === "Kun Huang"
        ? {
            "@type": "Person",
            name: "Kun Huang",
            jobTitle: "Founder",
            url: "https://visionablelandscaping.com/about",
            worksFor: { "@id": "https://visionablelandscaping.com/#business" },
          }
        : { "@id": "https://visionablelandscaping.com/#business" },
    publisher: { "@id": "https://visionablelandscaping.com/#business" },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://visionablelandscaping.com" },
      { "@type": "ListItem", position: 2, name: "Blog", item: "https://visionablelandscaping.com/blog" },
      { "@type": "ListItem", position: 3, name: post.title, item: url },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Nav />
      <main id="main-content">
        <header className="container-x pb-12 pt-12 text-center lg:pb-16 lg:pt-20">
          <nav aria-label="Breadcrumb" className="mb-8 text-xs text-muted">
            <ol className="flex flex-wrap items-center justify-center gap-2">
              <li><Link href="/" className="border-b border-ink/15 hover:text-text">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/blog" className="border-b border-ink/15 hover:text-text">Journal</Link></li>
              <li aria-hidden="true">/</li>
              <li>{post.category}</li>
            </ol>
          </nav>
          <h1 className="t-h1 mx-auto max-w-[20ch]">{post.title}</h1>
          {post.excerpt && <p className="mx-auto mt-8 max-w-2xl text-[17px] leading-relaxed text-muted lg:text-lg">{post.excerpt}</p>}
          <p className="mt-8 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
            <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.author}
            {post.updated && post.updated > post.date && (
              <>
                {" · Updated "}
                <time dateTime={post.updated}>{formatDate(post.updated)}</time>
              </>
            )}
          </p>
        </header>

        {post.coverImage && (
          <div className="container-x">
            <div className="relative aspect-[4/3] overflow-hidden bg-sand md:aspect-[16/9] lg:aspect-[21/10]">
              <Image src={post.coverImage} alt={post.title} fill sizes="(max-width: 1312px) 100vw, 1312px" priority className="object-cover" />
            </div>
          </div>
        )}

        <div className="container-x flex flex-col gap-12 py-14 lg:flex-row lg:gap-24 lg:py-24">
          <aside className="lg:w-64 lg:shrink-0">
            <div className="lg:sticky lg:top-28">
              {post.headings.length > 0 && (
                <details className="group border-y border-ink/15 lg:border-b-0" open>
                  <summary className="flex min-h-[48px] cursor-pointer items-center justify-between text-[11px] font-semibold uppercase tracking-[0.22em] text-bronze-ink lg:pointer-events-none">
                    In this article
                    <span aria-hidden="true" className="transition-transform group-open:rotate-180 lg:hidden">⌄</span>
                  </summary>
                  <nav aria-label="Table of contents" className="pb-4">
                    <ol className="text-[14px]">
                      {post.headings
                        .filter((h) => h.level === 2)
                        .map((h) => (
                          <li key={h.id} className="border-t border-ink/10">
                            <a href={`#${h.id}`} className="block py-2.5 leading-snug text-muted hover:text-text">
                              {h.text}
                            </a>
                          </li>
                        ))}
                    </ol>
                  </nav>
                </details>
              )}
              <Link href="/blog" className="mt-6 hidden text-[13px] text-muted underline-offset-4 hover:text-text hover:underline lg:inline-block">
                ← All articles
              </Link>
            </div>
          </aside>

          <article className="min-w-0 flex-1">
            <div
              className="prose prose-lg max-w-[720px]
                prose-headings:font-heading prose-headings:font-normal prose-headings:text-text
                prose-h2:mt-14 prose-h2:mb-5 prose-h2:text-[2.1rem] prose-h2:leading-tight
                prose-h3:mt-10 prose-h3:mb-3 prose-h3:text-[1.6rem]
                prose-p:text-[#3E3B35] prose-p:leading-[1.75]
                prose-a:text-bronze-ink prose-a:underline prose-a:decoration-bronze-ink/40 prose-a:underline-offset-4 hover:prose-a:decoration-bronze-ink
                prose-blockquote:my-10 prose-blockquote:border-l-0 prose-blockquote:pl-0 prose-blockquote:font-heading prose-blockquote:text-[1.75rem] prose-blockquote:font-light prose-blockquote:not-italic prose-blockquote:leading-snug prose-blockquote:text-text
                prose-li:text-[#3E3B35] prose-li:marker:text-bronze-ink
                prose-strong:font-semibold prose-strong:text-text
                prose-img:mx-auto prose-img:max-h-[70vh] prose-img:w-auto
                prose-hr:border-ink/15"
              dangerouslySetInnerHTML={{ __html: post.contentHtml }}
            />
          </article>
        </div>

        {related.length > 0 && (
          <section className="bg-sand">
            <div className="container-x py-20 sm:py-24">
              <div className="mb-10 flex items-baseline justify-between gap-6">
                <h2 className="t-h3">
                  Keep <em>reading.</em>
                </h2>
                <Link href="/blog" className="link-line">
                  All articles
                </Link>
              </div>
              <ul className="grid gap-12 sm:grid-cols-3 sm:gap-8">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link href={`/blog/${r.slug}`} className="group flex flex-col gap-3">
                      {r.coverImage && (
                        <div className="relative aspect-[4/3] overflow-hidden bg-stone2">
                          <Image
                            src={r.coverImage}
                            alt={r.title}
                            fill
                            sizes="(max-width: 640px) 100vw, 33vw"
                            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                          />
                        </div>
                      )}
                      <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                        {r.category} · {formatDate(r.date)}
                      </span>
                      <span className="font-heading text-[1.5rem] leading-tight">{r.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {mentionedServices.length > 0 && (
          <div className="pt-20 sm:pt-28">
            <RelatedCards
              title="The services behind this article"
              intro="Everything in this piece is work our own crew builds across the Bay Area."
              cards={mentionedServices.map((s) => {
                const photo = heroForService(s.slug);
                return {
                  href: `/services/${s.slug}`,
                  title: s.title,
                  blurb: s.shortDesc,
                  image: { src: photo.src, alt: photo.alt },
                };
              })}
            />
          </div>
        )}

        <CtaImage
          image={{
            src: "/photos/services/bench03.webp",
            alt: "Curved white seat wall with built-in lights around an artificial turf lawn at dusk",
          }}
          title={
            <>
              Ready to build <em>the yard you keep reading about?</em>
            </>
          }
          text="Free design consultation, and 3D renderings in the design phase before anything is built."
        />
      </main>
      <Footer />
    </>
  );
}
