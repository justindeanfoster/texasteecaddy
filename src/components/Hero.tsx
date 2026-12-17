function Hero() {
  return (
    <section className="relative overflow-hidden bg-texasnavy">
      <div
        className="pointer-events-none absolute -right-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-star/10 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-24">
        <div>
          <span className="inline-block rounded-full border border-star/40 bg-star/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-star">
            Handcrafted in Texas
          </span>
          <h1 className="mt-5 font-display text-5xl leading-[1.02] tracking-wide text-cream sm:text-6xl lg:text-7xl">
            Your Whole Bag,
            <br />
            <span className="text-star">On Your Belt.</span>
          </h1>
          <p className="mt-5 max-w-md text-lg text-cream/80">
            Tees, a Lone Star divot tool, and a magnetic ball marker in one
            hand-stitched leather caddy. Grab what you need without walking
            back to the cart.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#shop"
              className="rounded-full bg-texasred px-7 py-3 text-sm font-bold uppercase tracking-wide text-cream shadow-lg shadow-texasred/30 transition hover:bg-texasred/90"
            >
              Choose Yours
            </a>
            <a
              href="#on-course"
              className="rounded-full border border-cream/30 px-7 py-3 text-sm font-bold uppercase tracking-wide text-cream/90 transition hover:border-star hover:text-star"
            >
              See It in Use
            </a>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold uppercase tracking-widest text-cream/60">
            <li>&#9733; 4 leather colors</li>
            <li>&#9733; Hand-stitched</li>
            <li>&#9733; Fits in a pocket</li>
          </ul>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-3xl border border-cream/10 shadow-2xl shadow-black/40">
            <img
              src="/images/ttc-flatlay-workbench.webp"
              alt="Texas Tee Caddy open on a leatherworking bench, holding three tees, a star-cut divot tool, and a ball marker"
              width={1152}
              height={864}
              fetchPriority="high"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
