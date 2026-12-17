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
    title: "Pressed & Magnetized",
    description:
      "The Texas Tee Caddy name is pressed into the closure flap, and in-stitch magnets are set for the ball marker and the secure snap closure.",
  },
];

function HowItsMade() {
  return (
    <section id="craftsmanship" className="scroll-mt-20 bg-texasnavy py-24 text-cream">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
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
        </div>

        <ol className="mt-16 grid gap-10 sm:grid-cols-3">
          {steps.map((s) => (
            <li key={s.step} className="text-center sm:text-left">
              <span className="font-display text-4xl text-star">{s.step}</span>
              <h3 className="mt-2 font-display text-xl tracking-wide">
                {s.title}
              </h3>
              <p className="mt-2 text-sm text-cream/70">{s.description}</p>
            </li>
          ))}
        </ol>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          <figure className="overflow-hidden rounded-3xl border border-cream/10 shadow-2xl">
            <img
              src="/images/ttc-closed-wordmark.webp"
              alt="Closed Texas Tee Caddy with the name pressed into the leather flap, surrounded by leatherworking tools"
              width={1152}
              height={864}
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
          </figure>
          <figure className="overflow-hidden rounded-3xl border border-cream/10 shadow-2xl">
            <img
              src="/images/ttc-standing-workbench.webp"
              alt="Texas Tee Caddy standing open on the workbench next to waxed thread and an awl"
              width={1152}
              height={864}
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}

export default HowItsMade;
