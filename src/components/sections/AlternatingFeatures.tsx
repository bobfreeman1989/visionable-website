import Image from "next/image";

export type Feature = {
  title: string;
  body: string;
  bullets?: string[];
  image: { src: string; alt: string };
};

interface AlternatingFeaturesProps {
  features: Feature[];
  title?: string;
  intro?: string;
}

/**
 * Image/text rows that flip sides down the page. Used where a service or place
 * needs explaining next to evidence of it, rather than as a wall of prose.
 */
export default function AlternatingFeatures({ features, title, intro }: AlternatingFeaturesProps) {
  if (features.length === 0) return null;
  return (
    <section className="section-y">
      <div className="container-x">
        {title && (
          <div className="mb-14 max-w-3xl lg:mb-20">
            <h2 className="t-h2">{title}</h2>
            {intro && <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-muted">{intro}</p>}
          </div>
        )}
        <div className="flex flex-col gap-16 lg:gap-28">
          {features.map((f, i) => (
            <div key={f.title} className="flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-20">
              <div className={`relative aspect-[4/3] overflow-hidden bg-sand lg:aspect-[5/4] lg:basis-[54%] ${i % 2 ? "lg:order-2" : ""}`}>
                <Image src={f.image.src} alt={f.image.alt} fill sizes="(max-width: 1024px) 100vw, 54vw" className="object-cover" />
              </div>
              <div className="lg:basis-[46%]">
                <p className="mb-4 font-heading text-xl text-bronze-ink">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="t-h3">{f.title}</h3>
                <p className="mt-6 text-[16px] leading-relaxed text-muted">{f.body}</p>
                {f.bullets && f.bullets.length > 0 && (
                  <ul className="mt-8 border-t border-ink/15 text-[15px]">
                    {f.bullets.map((b) => (
                      <li key={b} className="border-b border-ink/15 py-3.5">
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
