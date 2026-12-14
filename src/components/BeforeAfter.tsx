"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronsLeftRight } from "lucide-react";

type Pair = {
  id: string;
  label: string;
  location: string;
  beforeSrc: string;
  afterSrc: string;
  afterPosition?: string;
  /** Badge on the left image. Not every left image is a bare yard: case 3 was
   *  shot mid-build, so it says so rather than calling it a "before". */
  beforeLabel?: string;
  /** Gallery tags this case shows, so a service page only gets cases that
   *  are about its service. */
  tags: string[];
};

const pairs: Pair[] = [
  {
    id: "01",
    label: "Outdoor Living Build",
    location: "Los Altos · replaced a gazebo, gravel and shed · pergola · composite deck",
    beforeSrc: "/photos/before-after/case-1-before-1280.webp",
    afterSrc: "/photos/before-after/case-1-after-1280.webp",
    afterPosition: "object-[50%_35%]",
    tags: ["pergola", "full-remodel", "turf"],
  },
  {
    id: "02",
    label: "Porcelain Paver Patio",
    location: "San Jose · porcelain pavers · grading · planting",
    beforeSrc: "/photos/before-after/case-2-before-1280.webp",
    afterSrc: "/photos/before-after/case-2-after-1280.webp",
    tags: ["pavers", "hardscape", "drainage"],
  },
  {
    id: "03",
    label: "Custom Sport Court",
    location: "San Jose · left image is mid-build: base and forms · modular court · hoop",
    beforeSrc: "/photos/before-after/case-3-before-1280.webp",
    afterSrc: "/photos/before-after/case-3-after-1280.webp",
    afterPosition: "object-[50%_42%]",
    beforeLabel: "During",
    tags: ["play", "full-remodel", "turf"],
  },
];

interface BeforeAfterProps {
  /** Limit to cases carrying one of these tags; omit to show every case. */
  tags?: string[];
}

export default function BeforeAfter({ tags }: BeforeAfterProps = {}) {
  const shown = tags ? pairs.filter((p) => p.tags.some((t) => tags.includes(t))) : pairs;
  const [activeIdx, setActiveIdx] = useState(0);
  const hoverTimer = useRef<ReturnType<typeof setTimeout>>();
  const pair = shown[activeIdx];

  if (!pair) return null;

  return (
    <section id="before-after" className="scroll-mt-24 bg-ink py-20 text-ivory sm:py-28 lg:py-36">
      <div className="container-x">
        <div className="mb-12 flex flex-col gap-6 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="eyebrow-dark mb-5">Recent projects</p>
            <h2 className="t-h2">
              The same yard, <em>before and after.</em>
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-body-dark">
            Drag to compare the starting point with the finished build.
            {shown.length > 1 && ` ${shown.length} recent projects.`}
          </p>
        </div>

        <Comparison key={pair.id} pair={pair} />

        {shown.length > 1 && (
          <div className="mt-8 grid gap-px border-t border-ivory/15 sm:grid-cols-3" role="tablist" aria-label="Choose a before and after project">
            {shown.map((p, i) => (
              <button
                key={p.id}
                type="button"
                role="tab"
                onClick={() => setActiveIdx(i)}
                // Hover previews a case too; the short delay keeps a cursor
                // passing over on its way elsewhere from swapping the photo.
                onMouseEnter={() => {
                  clearTimeout(hoverTimer.current);
                  hoverTimer.current = setTimeout(() => setActiveIdx(i), 120);
                }}
                onMouseLeave={() => clearTimeout(hoverTimer.current)}
                aria-selected={i === activeIdx}
                className={`border-t-2 py-5 pr-4 text-left transition-colors ${
                  i === activeIdx ? "border-bronze" : "border-transparent text-ivory/60 hover:text-ivory"
                }`}
              >
                <span className="block font-heading text-[1.6rem] font-normal leading-tight">{p.label}</span>
                <span className="mt-1 block text-[13px] text-body-dark">{p.location}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function Comparison({ pair }: { pair: Pair }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(50);
  const draggingRef = useRef(false);

  const setFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(0, Math.min(100, pct)));
  }, []);

  useEffect(() => {
    function onMove(e: PointerEvent) {
      if (!draggingRef.current) return;
      setFromClientX(e.clientX);
    }
    function onUp() {
      draggingRef.current = false;
    }
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, [setFromClientX]);

  function onPointerDown(e: React.PointerEvent) {
    draggingRef.current = true;
    setFromClientX(e.clientX);
  }

  function onKeyDown(e: React.KeyboardEvent) {
    const step = e.shiftKey ? 10 : 5;
    if (e.key === "ArrowLeft") {
      setPosition((p) => Math.max(0, p - step));
      e.preventDefault();
    } else if (e.key === "ArrowRight") {
      setPosition((p) => Math.min(100, p + step));
      e.preventDefault();
    } else if (e.key === "Home") {
      setPosition(0);
      e.preventDefault();
    } else if (e.key === "End") {
      setPosition(100);
      e.preventDefault();
    }
  }

  return (
    <div className="relative">
      <div
        ref={containerRef}
        onPointerDown={onPointerDown}
        className="relative aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/10] overflow-hidden select-none touch-pan-y cursor-ew-resize bg-moss"
        role="group"
        aria-roledescription="Before and after comparison"
        aria-label={`Before and after: ${pair.label}`}
      >
        <Image
          src={pair.afterSrc}
          alt={`${pair.label} after Visionable landscaping work`}
          fill
          quality={82}
          className={`object-cover ${pair.afterPosition ?? "object-center"}`}
          sizes="(max-width: 1312px) 100vw, 1312px"
          draggable={false}
        />

        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          aria-hidden="true"
        >
          <Image
            src={pair.beforeSrc}
            alt=""
            fill
            quality={82}
            className="object-cover object-center"
            sizes="(max-width: 1312px) 100vw, 1312px"
            draggable={false}
          />
        </div>

        <span className="absolute bottom-4 left-4 bg-ink/75 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-ivory">
          {pair.beforeLabel ?? "Before"}
        </span>
        <span className="absolute bottom-4 right-4 bg-ink/75 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-ivory">
          After
        </span>

        <div
          className="absolute top-0 bottom-0 w-px bg-ivory pointer-events-none"
          style={{ left: `${position}%`, transform: "translateX(-50%)" }}
        />
        <button
          type="button"
          role="slider"
          aria-label="Before and after image comparison slider"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(position)}
          aria-valuetext={`${Math.round(position)} percent revealed`}
          onKeyDown={onKeyDown}
          className="absolute top-1/2 -ml-7 -mt-7 flex h-14 w-14 cursor-ew-resize items-center justify-center rounded-full bg-ivory text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-bronze"
          style={{ left: `${position}%` }}
        >
          <ChevronsLeftRight className="h-5 w-5" strokeWidth={1.5} />
        </button>
      </div>

      <p className="mt-4 text-[13px] text-body-dark">
        {pair.location} · Drag the handle, or use the arrow keys.
      </p>
    </div>
  );
}
