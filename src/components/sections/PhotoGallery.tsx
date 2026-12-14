import Image from "next/image";
import type { Photo } from "@/content/gallery";

interface PhotoGalleryProps {
  photos: Photo[];
  title: string;
  intro?: string;
  /** Right-hand link in the section header, e.g. back to the full portfolio. */
  action?: React.ReactNode;
  dark?: boolean;
}

/**
 * Project gallery with a deliberate rhythm: the first photo runs double-wide and
 * double-tall so the section opens on one strong image instead of a uniform
 * tile grid.
 */
export default function PhotoGallery({ photos, title, intro, action, dark = false }: PhotoGalleryProps) {
  if (photos.length === 0) return null;
  // The big-first rhythm needs a full set; two to four photos sit as equal pairs.
  const rhythm = photos.length >= 5;
  return (
    <section className={dark ? "bg-ink py-20 text-ivory sm:py-28 lg:py-32" : "section-y"}>
      <div className="container-x">
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <h2 className="t-h2">{title}</h2>
            {intro && <p className={`mt-5 max-w-xl text-[15px] leading-relaxed ${dark ? "text-body-dark" : "text-muted"}`}>{intro}</p>}
          </div>
          {action}
        </div>
        <div className={`grid gap-3 sm:gap-4 ${rhythm ? "grid-cols-2 lg:grid-cols-4" : "grid-cols-1 sm:grid-cols-2"}`}>
          {photos.map((p, i) => (
            <figure key={p.src} className={rhythm && i === 0 ? "col-span-2 row-span-2" : ""}>
              <div
                className={`relative overflow-hidden ${dark ? "bg-moss" : "bg-sand"} ${
                  !rhythm ? "aspect-[4/3]" : i === 0 ? "aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[520px]" : "aspect-[4/5]"
                }`}
              >
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  sizes={i === 0 ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 1024px) 50vw, 25vw"}
                  className="object-cover"
                />
              </div>
              <figcaption className={`mt-2.5 text-xs leading-snug ${dark ? "text-muted-dark" : "text-muted"}`}>{p.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
