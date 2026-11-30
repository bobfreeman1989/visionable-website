import dynamic from "next/dynamic";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";
import { faqPageSchema } from "@/content/faq";

const BeforeAfter = dynamic(() => import("@/components/BeforeAfter"));
const Portfolio = dynamic(() => import("@/components/Portfolio"));

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageSchema) }}
      />
      <Nav />
      <main id="main-content">
        <Hero />
        <BeforeAfter />
        <Services />
        <Portfolio />
        <Process />
        <Testimonials />
        <FAQ />
        <ContactCTA />
      </main>
      <Footer />
    </>
  );
}
