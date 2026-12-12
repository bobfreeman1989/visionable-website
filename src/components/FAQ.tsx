import { homepageFaqs } from "@/content/faq";
import Accordion from "@/components/sections/Accordion";

export default function FAQ() {
  return (
    <section id="faq" className="scroll-mt-24 bg-sand">
      <div className="container-x flex flex-col gap-12 py-20 sm:py-28 lg:flex-row lg:gap-20 lg:py-32">
        <div className="lg:w-[34%] lg:shrink-0">
          <p className="eyebrow mb-5">Questions</p>
          <h2 className="t-h2">
            Before you <em>begin.</em>
          </h2>
          <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-muted">
            Everything homeowners usually ask before the first visit.
          </p>
        </div>
        <div className="min-w-0 flex-1">
          <Accordion items={homepageFaqs} idPrefix="home-faq" />
        </div>
      </div>
    </section>
  );
}
