import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PhoneLink from "@/components/PhoneLink";

interface CtaImageProps {
  image: { src: string; alt: string };
  eyebrow?: string;
  title: React.ReactNode;
  text: string;
  href?: string;
}

/** Closing call to action over a dusk photograph. One per page, at the end. */
export function CtaImage({ image, eyebrow = "Begin here", title, text, href = "/contact" }: CtaImageProps) {
  return (
    <section className="relative overflow-hidden bg-ink text-ivory">
      <Image src={image.src} alt={image.alt} fill sizes="100vw" quality={78} className="object-cover" />
      <div aria-hidden="true" className="absolute inset-0 bg-ink/65" />
      <div className="container-x relative flex flex-col items-center py-24 text-center sm:py-32 lg:py-40">
        <p className="eyebrow-dark mb-6">{eyebrow}</p>
        <h2 className="t-h1 max-w-[14ch]">{title}</h2>
        <p className="mt-7 max-w-xl text-[17px] leading-relaxed text-ivory/85">{text}</p>
        <div className="mt-10 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <Link href={href} className="btn-bronze">
            Book a design consultation <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </Link>
          <PhoneLink location="cta_image" className="btn-ghost">
            Call (510) 755-5616
          </PhoneLink>
        </div>
        <p className="mt-5 text-[13px] text-ivory/70">Free on-site design visit · We reply within 24 hours</p>
      </div>
    </section>
  );
}

interface CtaPlainProps {
  title: React.ReactNode;
  text: string;
  href?: string;
}

/** Quiet closing call to action on ivory, for index pages. */
export function CtaPlain({ title, text, href = "/contact" }: CtaPlainProps) {
  return (
    <section className="border-t border-ink/15">
      <div className="container-x flex flex-col gap-10 py-20 lg:flex-row lg:items-end lg:justify-between lg:py-32">
        <div className="max-w-3xl">
          <h2 className="t-h1">{title}</h2>
          <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-muted">{text}</p>
        </div>
        <div className="flex flex-col gap-3">
          <Link href={href} className="btn-ink">
            Book a design consultation <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </Link>
          <p className="text-[13px] text-muted">Free on-site design visit · We reply within 24 hours</p>
        </div>
      </div>
    </section>
  );
}

/** Eyebrow + heading + optional side note, the opening of most sections. */
export function SectionHead({
  eyebrow,
  title,
  note,
  dark = false,
  action,
}: {
  eyebrow: string;
  title: React.ReactNode;
  note?: React.ReactNode;
  dark?: boolean;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-12 flex flex-col gap-6 lg:mb-16 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-3xl">
        <p className={`${dark ? "eyebrow-dark" : "eyebrow"} mb-5`}>{eyebrow}</p>
        <h2 className="t-h2">{title}</h2>
      </div>
      {note && <div className={`max-w-sm text-[15px] leading-relaxed ${dark ? "text-body-dark" : "text-muted"}`}>{note}</div>}
      {action}
    </div>
  );
}
