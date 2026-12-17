const dimensions = [
  { label: "Front Panel", value: '4in x 2.75in' },
  { label: "Back Panel (Strap Open)", value: '5.6in x 2.15in' },
  { label: "Full Strap, Pre-Fold", value: '13.6in x 2.75in' },
  { label: "Tee Pockets", value: "3, plus 1 divot tool slot" },
  { label: "Closure", value: "In-stitch magnets, fold-over strap" },
  { label: "Material", value: "Genuine leather, hand-stitched" },
];

function Specs() {
  return (
    <section id="specs" className="scroll-mt-20 bg-cream py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-texasred">
            The pattern
          </span>
          <h2 className="mt-3 font-display text-4xl tracking-wide text-leather-900 sm:text-5xl">
            Precision-Cut, Not Guessed At
          </h2>
          <p className="mt-4 text-leather-700">
            Every dimension is engineered so the caddy folds flat, holds its
            shape, and fits in your pocket.
          </p>
        </div>

        <dl className="mx-auto mt-14 grid max-w-3xl gap-4 sm:grid-cols-2">
          {dimensions.map((d) => (
            <div
              key={d.label}
              className="flex items-center justify-between gap-4 rounded-xl border border-leather-200 bg-white px-6 py-4 shadow-sm"
            >
              <dt className="text-sm font-semibold text-leather-700">{d.label}</dt>
              <dd className="text-right text-sm font-bold text-leather-900">{d.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export default Specs;
