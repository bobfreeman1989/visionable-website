import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Statement from "@/components/home/Statement";
import SelectedWork from "@/components/home/SelectedWork";
import BeforeAfter from "@/components/BeforeAfter";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import { CtaImage } from "@/components/sections/CtaSections";
import Footer from "@/components/Footer";
import { faqPageSchema } from "@/content/faq";

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageSchema) }}
      />
      <Nav tone="dark" />
      <main id="main-content">
        {/* The vision, then proof: finished rooms, a yard changing, what we
            build and how, and neighbours saying it in their own words. */}
        <Hero />
        <Statement />
        <SelectedWork />
        <BeforeAfter />
        <Services />
        <Process />
        <Testimonials />
        <FAQ />
        <CtaImage
          image={{ src: "/photos/services/lighting01.webp", alt: "Lit white seat wall and wood bench around a lawn at dusk" }}
          title={
            <>
              Share your <em>vision.</em>
            </>
          }
          text="We walk your property, talk through how you want to live outdoors, and take measurements. The visit is free."
        />
      </main>
      <Footer />
    </>
  );
}
