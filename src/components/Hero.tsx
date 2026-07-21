function Hero() {
  return (
    <section className="relative overflow-hidden bg-texasnavy text-cream">
      <div className="absolute inset-0 bg-leather-grain opacity-60" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-2 md:py-32">
        <div className="flex flex-col justify-center gap-6">
          <span className="w-fit rounded-full border border-star/40 bg-star/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-star">
            Handcrafted in Texas
          </span>
          <h1 className="font-display text-5xl leading-[1.05] tracking-wide sm:text-6xl md:text-7xl">
            Your Whole Bag,
            <br />
            <span className="text-star">One Pocket.</span>
          </h1>
          <p className="max-w-md text-lg text-cream/80">
            The Texas Tee Caddy holds your tees, divot tool, and a magnetic
            ball marker in a single hand-stitched leather holster — stamped
            with the Lone Star and built to outlast the round.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#waitlist"
              className="rounded-full bg-texasred px-7 py-3 text-sm font-bold uppercase tracking-wide text-cream shadow-lg shadow-texasred/30 transition hover:bg-texasred/90"
            >
              Join the Waitlist
            </a>
            <a
              href="#features"
              className="rounded-full border border-cream/30 px-7 py-3 text-sm font-bold uppercase tracking-wide text-cream/90 transition hover:border-star hover:text-star"
            >
              See How It Works
            </a>
          </div>
        </div>

        <div className="relative flex items-center justify-center">
          <div className="absolute h-72 w-72 rounded-full bg-star/10 blur-3xl md:h-96 md:w-96" aria-hidden="true" />
          <div className="relative w-full max-w-md rounded-3xl border border-cream/10 bg-leather-800 p-4 shadow-2xl">
            <img
              src="/images/side-profile.jpg"
              alt="Texas Tee Caddy front and back panel diagram showing tee slots, divot tool pocket, and magnetic ball marker"
              className="w-full rounded-2xl bg-cream"
            />
            <p className="mt-3 text-center text-xs uppercase tracking-widest text-cream/50">
              Concept Design &mdash; Front &amp; Back Panels
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
