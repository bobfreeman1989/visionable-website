import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import BlogGrid from "@/components/BlogGrid";
import { getBlogPosts } from "@/lib/blog";
import PageHeader from "@/components/sections/PageHeader";
import { CtaPlain } from "@/components/sections/CtaSections";

export const metadata = {
  title: "Landscaping Blog, Tips & Trends | Visionable Landscaping",
  description:
    "Expert landscaping tips, design trends, and project insights for Bay Area homeowners. Practical advice from a 5.0-rated Bay Area design-build team.",
  openGraph: {
    title: "Landscaping Blog, Tips & Trends | Visionable Landscaping",
    description: "Landscaping tips and design inspiration from a 5.0-rated Bay Area design-build team.",
    url: "https://visionablelandscaping.com/blog",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Visionable Landscaping blog and Bay Area backyard project insights",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Landscaping Blog, Tips & Trends | Visionable Landscaping",
    description: "Landscaping tips and design inspiration from a 5.0-rated Bay Area design-build team.",
    images: ["/og-image.jpg"],
  },
  alternates: { canonical: "https://visionablelandscaping.com/blog" },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://visionablelandscaping.com" },
    { "@type": "ListItem", position: 2, name: "Blog", item: "https://visionablelandscaping.com/blog" },
  ],
};

export default function BlogIndex() {
  const posts = getBlogPosts();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Nav />
      <main id="main-content">
        <PageHeader
          eyebrow="Journal"
          crumbs={[{ label: "Home", href: "/" }, { label: "Journal" }]}
          title={
            <>
              Landscape insights for <em>Bay Area homeowners.</em>
            </>
          }
          lede="Project stories, planning guides and local rules from the team that builds the work: materials that hold up, layouts that get used, and the questions worth asking before you break ground."
        />
        <section className="container-x pb-20 lg:pb-32">
          <BlogGrid posts={posts} />
        </section>
        <CtaPlain
          title={
            <>
              Have a yard <em>in mind?</em>
            </>
          }
          text="Reading is one thing; standing in it is another. Book a free design consultation, and in the design phase we show you your yard in 3D before anything is built."
        />
      </main>
      <Footer />
    </>
  );
}
