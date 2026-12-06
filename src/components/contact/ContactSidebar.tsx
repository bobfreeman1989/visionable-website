import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import {
  contactInfo,
  whyChooseItems,
} from "@/content/contact";

export function ContactSidebar({ showContactCards = true }: { showContactCards?: boolean }) {
  return (
    <div className="lg:col-span-2 space-y-6">
      {showContactCards && (
        <div className="bg-surface rounded-2xl border border-stone-200 divide-y divide-stone-200/80">
          {contactInfo.map((item) => (
            <div key={item.title} className="flex items-start gap-3.5 px-5 py-4">
              <item.Icon className="w-5 h-5 text-primary mt-0.5 shrink-0" strokeWidth={1.5} />
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-stone-500">
                  {item.title}
                </p>
                <p className="text-sm font-medium text-stone-900 mt-0.5 break-words">{item.main}</p>
                <p className="text-xs text-stone-500 mt-0.5">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="bg-surface rounded-2xl p-6 border border-stone-200">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary mb-3">
          Why Visionable
        </p>
        <ul className="space-y-2.5">
          {whyChooseItems.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm text-stone-600">
              <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" strokeWidth={1.5} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {!showContactCards && (
        <div className="bg-surface rounded-2xl p-6 border border-stone-200">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary mb-3">
            What happens next
          </p>
          <ol className="space-y-3 text-sm text-stone-600">
            <li className="flex items-start gap-3">
              <span className="text-xs font-semibold text-primary bg-primary/10 rounded-full w-6 h-6 inline-flex items-center justify-center shrink-0 mt-0.5">
                01
              </span>
              <span>We reply within 24 hours to schedule a free on-site walk at your home.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-xs font-semibold text-primary bg-primary/10 rounded-full w-6 h-6 inline-flex items-center justify-center shrink-0 mt-0.5">
                02
              </span>
              <span>We measure the yard, listen to how you want to use it, and talk through budget range.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-xs font-semibold text-primary bg-primary/10 rounded-full w-6 h-6 inline-flex items-center justify-center shrink-0 mt-0.5">
                03
              </span>
              <span>In the paid 3D design phase, you approve every detail before signing a fixed-price build contract.</span>
            </li>
          </ol>
        </div>
      )}

      {/* Real founder presence right beside the form: answers "who is coming
          to my backyard?" and balances the form column height. */}
      <div className="bg-surface rounded-2xl p-6 border border-stone-200">
        <div className="flex items-center gap-4 mb-4">
          <div className="relative w-14 h-14 rounded-full overflow-hidden border border-stone-200 shrink-0 bg-stone-100">
            <Image
              src="/about.jpg"
              alt="Kun Huang (Bob), founder of Visionable Landscaping"
              fill
              sizes="56px"
              className="object-cover object-top"
            />
          </div>
          <div>
            <p className="font-semibold text-stone-900 text-sm">Kun Huang (Bob)</p>
            <p className="text-xs text-stone-500">Founder · CSLB #1101860</p>
          </div>
        </div>
        <p className="text-sm text-stone-600 leading-relaxed mb-4">
          When you book a site visit, you meet the design-build team that actually plans and
          builds your yard — no sales handoff and no mystery subcontractors.
        </p>
        <Link
          href="/about"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
        >
          Meet the team
          <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
        </Link>
      </div>
    </div>
  );
}
