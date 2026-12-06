"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import * as m from "motion/react-m";
import { useInView, useReducedMotion } from "motion/react";
import MotionRoot, { ease } from "@/components/motion/MotionRoot";

// Steps 1 and 4 are the same Los Altos yard, so the section opens on the
// starting point and closes on the finished build. Step 2 uses a finished
// yard as a stand-in until we have a real 3D render; step 3 is a real
// mid-build shot. The alt text describes what is actually in frame.
const steps = [
  {
    num: "01",
    title: "Share Your Vision",
    desc: "A free design consultation: we visit your home, see the space, and learn what matters to you — weekend cookouts? A quiet morning coffee spot? Somewhere the kids won’t want to leave?",
    timeline: "1–2 hours",
    src: "/photos/before-after/case-1-before-1280.webp",
    alt: "Los Altos backyard before the project, with an old gazebo, shed and gravel",
  },
  {
    num: "02",
    title: "See It Before It’s Real",
    desc: "In our paid design phase, 3D renderings let you test layouts, swap materials, and lock in every detail before construction starts — eliminating mid-build surprises so we can quote a fixed-price contract. Usually 1–2 weeks after the visit.",
    timeline: "1–2 weeks",
    src: "/photos/services/design01.webp",
    alt: "Finished backyard with a pergola lounge, curved planting beds and a paver path",
  },
  {
    num: "03",
    title: "Watch It Come to Life",
    desc: "Our own crew builds it on a fixed-price contract, with daily photo updates. If the site turns up something hidden, like buried concrete, you approve any change in writing first. Most builds take 2–6 weeks.",
    timeline: "2–6 weeks",
    src: "/photos/before-after/case-3-before-1280.webp",
    alt: "Mid-build: compacted base and edge forms set for a backyard sports court",
  },
  {
    num: "04",
    title: "Live In It",
    desc: "Final walkthrough, care guide, and a written workmanship warranty. Then invite everyone over. The best test of any outdoor space is the first gathering.",
    timeline: "Day 1",
    src: "/photos/before-after/case-1-after-1280.webp",
    alt: "The same Los Altos backyard after the build, with pergola, composite deck and sectional",
  },
];

const STEP_MS = 5000;

export default function Process() {
  return (
    <section id="process" className="py-14 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl text-stone-900 mb-4">
            From Vision to &ldquo;Come Over for Dinner&rdquo;
          </h2>
          <p className="text-stone-500 max-w-2xl mx-auto">
            Four steps from the yard you have to the outdoor space you&apos;ve been picturing.
          </p>
        </div>
        <MotionRoot>
          <Steps />
        </MotionRoot>
      </div>
    </section>
  );
}

function Steps() {
  const [active, setActive] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const [autoplay, setAutoplay] = useState(true);
  const baseId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef, { amount: 0.5 });
  const reduceMotion = useReducedMotion();
  const playing = autoplay && inView && !paused && !reduceMotion;
  // Desktop with a mouse: every step stays expanded and the pointer picks the
  // photo. Collapsing rows under a hovering cursor would shift the next row
  // into place and re-trigger hover, so that mode never changes layout.
  const [canHover, setCanHover] = useState(false);
  const hoverTimer = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (hover: hover)");
    const update = () => setCanHover(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  function go(i: number) {
    if (i === active) return;
    setPrev(active);
    setActive(i);
  }

  // A short intent delay so sweeping the cursor across rows doesn't fire a
  // wipe for every row it passes over.
  function hoverTo(i: number) {
    clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => go(i), 80);
  }

  // Walk through the steps on a timer while the section is on screen; a
  // click hands control to the visitor for good, hover pauses it.
  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => go((active + 1) % steps.length), STEP_MS);
    return () => clearTimeout(t);
  });

  return (
    <div
      ref={rootRef}
      className={`grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] ${canHover ? "items-stretch" : "lg:items-start"}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* 4:3 stage that never follows the accordion. In hover mode the rows
          never change height, so the stage can safely match the list. */}
      <div
        className={`relative overflow-hidden rounded-2xl bg-stone-200 lg:order-2 ${
          canHover ? "min-h-[26rem]" : "aspect-[4/3]"
        }`}
      >
        {/* Every step stays mounted underneath so its photo is cached before it wipes in */}
        {steps.map((s, i) => (
          <Image
            key={s.num}
            src={s.src}
            alt=""
            aria-hidden="true"
            fill
            quality={82}
            className={`object-cover ${i === prev ? "" : "opacity-0"}`}
            sizes="(max-width: 1024px) 100vw, 55vw"
          />
        ))}
        <m.div
          key={active}
          className="absolute inset-0"
          initial={prev === null ? false : { clipPath: "inset(0% 0% 0% 100%)", scale: 1.08 }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)", scale: 1 }}
          transition={{ duration: 0.7, ease }}
        >
          <Image
            src={steps[active].src}
            alt={steps[active].alt}
            fill
            quality={82}
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 55vw"
          />
        </m.div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/0 to-black/0 pointer-events-none" />
        <div className="absolute bottom-4 left-5 right-5 flex items-center gap-3 text-white" aria-hidden="true">
          <span className="text-sm font-medium tabular-nums">
            {steps[active].num} / 0{steps.length}
          </span>
          <span className="text-lg font-heading">{steps[active].title}</span>
        </div>
      </div>

      <ol className="flex flex-col gap-2 lg:order-1">
        {steps.map((s, i) => {
          const open = i === active;
          const expanded = canHover || open;
          const panelId = `${baseId}-panel-${i}`;
          const buttonId = `${baseId}-button-${i}`;
          return (
            <li
              key={s.num}
              onMouseEnter={canHover ? () => hoverTo(i) : undefined}
              onMouseLeave={canHover ? () => clearTimeout(hoverTimer.current) : undefined}
              className={`relative overflow-hidden rounded-2xl border transition-[background-color,border-color,box-shadow,opacity] duration-300 ${
                open ? "bg-background border-primary/30 shadow-md" : "bg-background/80 border-stone-200 hover:border-primary/30"
              } ${canHover && !open ? "opacity-85 hover:opacity-100" : ""}`}
            >
              <h3>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={panelId}
                  onClick={() => {
                    setAutoplay(false);
                    go(i);
                  }}
                  onFocus={canHover ? () => go(i) : undefined}
                  className="flex w-full items-center gap-4 px-5 py-3.5 text-left rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <span
                    className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold transition-colors duration-300 ${
                      open ? "bg-primary text-white" : "bg-primary/10 text-primary"
                    }`}
                  >
                    {s.num}
                  </span>
                  <span className="text-lg text-stone-900">{s.title}</span>
                  <span className="ml-auto shrink-0 text-xs font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
                    {s.timeline}
                  </span>
                </button>
              </h3>
              {/* Collapsed panels stay in the DOM so every step's copy is still indexable */}
              <m.div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                aria-hidden={!expanded}
                initial={false}
                animate={{ height: expanded ? "auto" : 0, opacity: expanded ? 1 : 0 }}
                className="overflow-hidden"
              >
                <div className="px-5 pb-4 pl-[4.25rem]">
                  <p className="text-sm text-stone-600 leading-relaxed">{s.desc}</p>
                </div>
              </m.div>
              {/* Autoplay progress: restarts with each step, freezes while paused */}
              {open && autoplay && !reduceMotion && (
                <m.div
                  key={`${active}-${playing}`}
                  className="absolute bottom-0 left-0 h-0.5 w-full origin-left bg-primary"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: playing ? 1 : 0 }}
                  transition={{ duration: playing ? STEP_MS / 1000 : 0, ease: "linear" }}
                />
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
