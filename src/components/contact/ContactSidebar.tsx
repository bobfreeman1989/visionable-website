import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PhoneLink from "@/components/PhoneLink";

const steps = [
  { n: "01", title: "Free design visit", sub: "At your home · 1–2 hours" },
  { n: "02", title: "3D design & fixed price", sub: "Paid design phase · 1–2 weeks" },
  { n: "03", title: "Built by our own crew", sub: "Most builds · 2–6 weeks" },
];

export function ContactSidebar({
  title,
  subtitle,
  showContactCards = true,
}: {
  title: string;
  subtitle: string;
  showContactCards?: boolean;
}) {
  return (
    <div className="bg-ink text-ivory lg:basis-[42%] lg:shrink-0">
      <div className="px-5 py-14 sm:px-10 lg:px-16 lg:py-24">
        <p className="eyebrow-dark mb-5">Book a design consultation</p>
        <h2 className="t-h2">{title}</h2>
        <p className="mt-6 max-w-md text-[16px] leading-relaxed text-[#C9C3B7]">{subtitle}</p>

        <ol className="mt-12 border-t border-ivory/15">
          {steps.map((s) => (
            <li key={s.n} className="flex gap-5 border-b border-ivory/15 py-5">
              <span className="font-heading text-xl text-bronze">{s.n}</span>
              <span>
                <span className="block font-heading text-2xl leading-tight">{s.title}</span>
                <span className="text-sm text-muted-dark">{s.sub}</span>
              </span>
            </li>
          ))}
        </ol>

        <div className="mt-12 flex items-center gap-4">
          <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full bg-moss">
            <Image src="/about.jpg" alt="Kun Huang (Bob), founder of Visionable Landscaping" fill sizes="56px" className="object-cover object-top" />
          </div>
          <div>
            <p className="font-heading text-xl leading-tight">Kun Huang (Bob)</p>
            <p className="text-xs text-muted-dark">Founder · CSLB #1101860</p>
          </div>
        </div>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-body-dark">
          When you book a site visit, you meet the people who will plan and build your yard — no sales
          handoff and no mystery subcontractors.{" "}
          <Link href="/about" className="inline-flex items-center gap-1 text-bronze underline-offset-4 hover:underline">
            Meet the studio <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </Link>
        </p>

        {showContactCards && (
          <div className="mt-12 grid grid-cols-1 gap-6 border-t border-ivory/15 pt-8 text-sm sm:grid-cols-2">
            <div>
              <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-dark">Call</p>
              <PhoneLink location="contact_sidebar" className="font-heading text-2xl hover:text-bronze">
                (510) 755-5616
              </PhoneLink>
              <p className="text-muted-dark">Mon–Fri, 7:30 AM–5 PM</p>
            </div>
            <div>
              <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-dark">Email</p>
              <a href="mailto:info@visionablelandscaping.com" className="break-all hover:text-bronze">
                info@visionablelandscaping.com
              </a>
              <p className="text-muted-dark">We reply within 24 hours</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
