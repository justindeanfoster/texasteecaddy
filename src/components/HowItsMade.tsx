const steps = [
  {
    step: "01",
    title: "One Strap of Leather",
    description:
      "Every caddy starts as a single 13.6in strap of genuine leather, cut and shaped in three connected panels.",
  },
  {
    step: "02",
    title: "Folded & Stitched",
    description:
      "The strap folds into a front tee pocket, a rear ball-marker holster, and a closure flap, then it's hand-stitched along every edge.",
  },
  {
    step: "03",
    title: "Stamped & Magnetized",
    description:
      "A Texas star is hand-tooled into the closure flap, and in-stitch magnets are set for the ball marker and the secure snap closure.",
  },
];

function HowItsMade() {
  return (
    <section id="craftsmanship" className="bg-texasnavy py-24 text-cream">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-star">
              How it's made
            </span>
            <h2 className="mt-3 font-display text-4xl tracking-wide sm:text-5xl">
              Cut, Folded, and Stitched by Hand
            </h2>
            <p className="mt-4 text-cream/80">
              No mass-produced plastic. The Texas Tee Caddy is patterned from
              a single piece of leather, so it holds its shape and wears in,
              not out.
            </p>

            <ol className="mt-10 space-y-8">
              {steps.map((s) => (
                <li key={s.step} className="flex gap-5">
                  <span className="font-display text-3xl text-star">
                    {s.step}
                  </span>
                  <div>
                    <h3 className="font-display text-xl tracking-wide">
                      {s.title}
                    </h3>
                    <p className="mt-1 text-sm text-cream/70">
                      {s.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-3xl border border-cream/10 bg-leather-800 p-4 shadow-2xl">
            <img
              src="/images/pockets-detail.jpg"
              alt="Detail diagram of the Texas Tee Caddy's tee pockets, divot tool slot, and side profile"
              className="w-full rounded-2xl bg-cream"
            />
            <p className="mt-3 text-center text-xs uppercase tracking-widest text-cream/50">
              Detail &mdash; Tee Pockets &amp; Closure
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HowItsMade;
