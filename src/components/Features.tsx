const features = [
  {
    title: "Magnetic Ball Marker",
    description:
      "An in-stitch magnet holds your custom ball marker securely in its own pocket, so it's always exactly where you left it.",
    icon: "◎",
  },
  {
    title: "Tee & Divot Tool Storage",
    description:
      "Three snug leather pockets hold a full set of tees plus your divot tool, keeping everything upright and easy to grab.",
    icon: "✒",
  },
  {
    title: "Lone Star Divot Tool",
    description:
      "A steel divot tool with a Texas star cut clean through it, riding in its own stitched leather sleeve.",
    icon: "★",
  },
  {
    title: "Secure Magnetic Closure",
    description:
      "The back strap folds over and snaps shut with hidden in-stitch magnets, keeping your gear locked in through 18 holes.",
    icon: "▣",
  },
  {
    title: "Pocket-Sized Footprint",
    description:
      "At just 4in x 2.75in, it clips to your belt, pants, or bag and disappears into your pocket between shots.",
    icon: "▢",
  },
  {
    title: "Built From a Single Strap",
    description:
      "Cut and folded from one continuous piece of leather, then hand-stitched for a durable, low-bulk build that ages beautifully.",
    icon: "≡",
  },
];

function Features() {
  return (
    <section id="features" className="scroll-mt-20 bg-cream py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-texasred">
            Built for the course
          </span>
          <h2 className="mt-3 font-display text-4xl tracking-wide text-leather-900 sm:text-5xl">
            Everything You Carry, Nothing You Notice
          </h2>
          <p className="mt-4 text-leather-700">
            Every detail of the Texas Tee Caddy was designed around one round
            of golf &mdash; from the first tee shot to the last putt.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border border-leather-200 bg-white/60 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-texasnavy text-xl text-star">
                {feature.icon}
              </div>
              <h3 className="mt-4 font-display text-xl tracking-wide text-leather-900">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-leather-700">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;
