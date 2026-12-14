import { ContactForm } from "@/components/contact/ContactForm";
import { ContactSidebar } from "@/components/contact/ContactSidebar";

interface ContactCTAProps {
  title?: string;
  subtitle?: string;
  /** Passed through to preselect the service dropdown on service pages. */
  defaultService?: string;
  detailsPlaceholder?: string;
  /** The contact page already lists these details elsewhere. */
  showContactCards?: boolean;
}

/** The consultation form. An ink panel says what happens next and who you
 *  will meet; the form sits beside it on ivory. */
export default function ContactCTA({
  title = "Tell us about your yard",
  subtitle = "The on-site visit is free. We walk your property, talk through how you want to live outdoors, and take measurements.",
  defaultService,
  detailsPlaceholder,
  showContactCards = true,
}: ContactCTAProps = {}) {
  return (
    <section id="contact" className="scroll-mt-20 border-t border-ink/10">
      <div className="flex flex-col lg:flex-row">
        <ContactSidebar title={title} subtitle={subtitle} showContactCards={showContactCards} />
        <div className="min-w-0 flex-1 bg-ivory">
          <div className="mx-auto max-w-[760px] px-5 py-14 sm:px-10 lg:px-16 lg:py-24">
            <ContactForm defaultService={defaultService} detailsPlaceholder={detailsPlaceholder} />
          </div>
        </div>
      </div>
    </section>
  );
}
