"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

type Item = { title: string; desc: string; link: string; photo: string; alt: string; caption: string };

/** Numbered list beside one tall photograph. On desktop, hovering or focusing
 *  a row crossfades the photo (after a short delay, so a passing cursor does
 *  not flicker it); rows keep a fixed height so nothing moves under the
 *  pointer. Phones get the list alone. */
export default function ServiceList({ items }: { items: Item[] }) {
  const [active, setActive] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  const pick = (i: number) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setActive(i), 90);
  };

  return (
    <div className="flex flex-col gap-14 lg:flex-row lg:gap-20">
      <div className="min-w-0 flex-1">
        <p className="eyebrow mb-5">What we create</p>
        <h2 className="t-h2 mb-12">
          The whole yard,
          <br />
          <em>designed once.</em>
        </h2>
        <ol className="border-t border-ink/15">
          {items.map((s, i) => (
            <li key={s.title} className="border-b border-ink/15">
              <Link
                href={s.link}
                onMouseEnter={() => pick(i)}
                onFocus={() => setActive(i)}
                className="group flex min-h-[44px] items-baseline gap-5 py-6 sm:gap-7 sm:py-7"
              >
                <span className={`w-8 font-heading text-lg sm:text-xl ${i === active ? "text-bronze-ink" : "text-muted"}`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex-1">
                  <span className="block font-heading text-[1.65rem] leading-tight sm:text-[2.1rem]">{s.title}</span>
                  <span
                    className={`mt-1.5 hidden max-w-[56ch] text-[15px] leading-relaxed text-muted sm:block lg:transition-opacity lg:duration-300 ${
                      i === active ? "lg:opacity-100" : "lg:opacity-0"
                    }`}
                  >
                    {s.desc}
                  </span>
                </span>
                <ArrowRight
                  className="h-5 w-5 self-center text-bronze-ink transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={1.5}
                />
              </Link>
            </li>
          ))}
        </ol>
      </div>
      <figure className="relative hidden lg:block lg:w-[38%] lg:shrink-0">
        <div className="sticky top-28">
          <div className="relative h-[760px] overflow-hidden bg-sand">
            {items.map((s, i) => (
              <Image
                key={s.photo}
                src={s.photo}
                alt={i === active ? s.alt : ""}
                aria-hidden={i !== active}
                fill
                sizes="38vw"
                className={`object-cover transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  i === active ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
          </div>
          <figcaption className="mt-3 text-xs tracking-[0.06em] text-muted">{items[active].caption}</figcaption>
        </div>
      </figure>
    </div>
  );
}
