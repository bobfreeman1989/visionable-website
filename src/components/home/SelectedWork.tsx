import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { caseStudies, type CaseStudy } from "@/content/case-studies";

const PICKS = [
  "motorized-pergola-modern-backyard",
  "family-outdoor-kitchen-pergola-play-yard",
  "front-and-backyard-paver-lighting-remodel",
];

/** Three case studies, one large and two stacked: proof first, the full
 *  portfolio one click away. */
export default function SelectedWork() {
  const picked = PICKS.map((slug) => caseStudies.find((c) => c.slug === slug)).filter(
    (c): c is CaseStudy => Boolean(c),
  );
  const [lead, ...rest] = picked.length === 3 ? picked : caseStudies.slice(0, 3);
  return (
    <section id="portfolio" className="scroll-mt-24 pb-20 sm:pb-28 lg:pb-36">
      <div className="container-x">
        <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow mb-5">Selected work</p>
            <h2 className="t-h2">
              Outdoor rooms,
              <br />
              <em>lived in.</em>
            </h2>
          </div>
          <Link href="/portfolio" className="link-line self-start sm:self-auto">
            All projects <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </Link>
        </div>

        <div className="flex flex-col gap-10 lg:flex-row lg:gap-8">
          <Link href={`/portfolio/${lead.slug}`} className="group flex flex-col gap-5 lg:basis-2/3">
            <div className="relative aspect-[4/3] overflow-hidden bg-sand lg:aspect-auto lg:h-[640px]">
              <Image
                src={lead.heroImage.src}
                alt={lead.heroImage.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
              />
            </div>
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h3 className="t-title">{lead.shortTitle}</h3>
              <span className="text-xs uppercase tracking-[0.12em] text-muted">01 — {lead.location}</span>
            </div>
            <p className="-mt-2 text-sm text-muted">{lead.scopeTags.slice(1, 5).join(" · ")}</p>
          </Link>
          <div className="flex flex-col gap-10 lg:basis-1/3 lg:gap-8">
            {rest.map((cs, i) => (
              <Link key={cs.slug} href={`/portfolio/${cs.slug}`} className="group flex flex-col gap-4">
                <div className="relative aspect-[4/3] overflow-hidden bg-sand lg:aspect-auto lg:h-[300px]">
                  <Image
                    src={cs.heroImage.src}
                    alt={cs.heroImage.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />
                </div>
                <span className="text-xs uppercase tracking-[0.12em] text-muted">
                  0{i + 2} — {cs.location}
                </span>
                <h3 className="-mt-2 font-heading text-2xl font-normal leading-tight">{cs.shortTitle}</h3>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
