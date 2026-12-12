/** The studio in one sentence, then the three promises that sentence rests on. */
export default function Statement() {
  const points = [
    { title: "Designed", text: "3D renderings let you test layouts and swap materials before construction starts." },
    { title: "Built", text: "Our own crew, start to finish, with daily photo updates while we work." },
    { title: "Priced", text: "A fixed construction price, confirmed once the design is locked in." },
  ];
  return (
    <section className="section-y">
      <div className="container-x flex flex-col gap-10 lg:flex-row lg:gap-16">
        <p className="eyebrow lg:w-64 lg:shrink-0 lg:pt-3">The studio</p>
        <div className="min-w-0 flex-1">
          <p className="t-statement">
            One team draws the whole yard, lets you walk through it in 3D, then builds it — so the
            courtyard you approve is <em>the courtyard you live in.</em>
          </p>
          <div className="mt-16 grid gap-10 border-t border-ink/15 pt-9 sm:grid-cols-3">
            {points.map((p) => (
              <div key={p.title}>
                <h3 className="font-heading text-[1.75rem] font-normal">{p.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
