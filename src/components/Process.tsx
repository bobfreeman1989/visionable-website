const steps = [
  {
    num: "01",
    title: "Share your vision",
    desc: "A free design consultation: we visit your home, see the space, and learn what matters to you — weekend cookouts, a quiet morning coffee spot, somewhere the kids won’t want to leave.",
    timeline: "1–2 hours",
  },
  {
    num: "02",
    title: "See it before it’s real",
    desc: "In our paid design phase, 3D renderings let you test layouts, swap materials, and lock in every detail before construction starts, so we can quote a fixed-price contract.",
    timeline: "1–2 weeks",
  },
  {
    num: "03",
    title: "Watch it come to life",
    desc: "Our own crew builds it on a fixed-price contract, with daily photo updates. If the site turns up something hidden, you approve any change in writing first.",
    timeline: "2–6 weeks",
  },
  {
    num: "04",
    title: "Live in it",
    desc: "Final walkthrough, care guide, and a written workmanship warranty. Then invite everyone over.",
    timeline: "Day 1",
  },
];

export default function Process() {
  return (
    <section id="process" className="scroll-mt-24 bg-moss py-20 text-ivory sm:py-28 lg:py-36">
      <div className="container-x">
        <p className="eyebrow-dark mb-5">The process</p>
        <h2 className="t-h2 mb-14 max-w-[14ch] lg:mb-20">
          From vision to <em>&ldquo;come over for dinner.&rdquo;</em>
        </h2>
        <ol className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <li key={s.num} className="border-t border-ivory/20 pt-6 sm:pt-7">
              <p className="font-heading text-5xl font-light leading-none text-bronze sm:text-6xl">{s.num}</p>
              <h3 className="mt-5 sm:mt-7 font-heading text-[1.75rem] font-normal leading-tight">{s.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-body-dark">{s.desc}</p>
              <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-ivory/70">{s.timeline}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
