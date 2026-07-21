function Hero() {
  return (
    <section className="relative overflow-hidden bg-texasnavy">
      <img
        src="/images/ttc-real.jpg"
        alt="Finished Texas Tee Caddy leather holster on a workbench surrounded by leatherworking tools"
        className="h-[34rem] w-full object-cover sm:h-[40rem] md:h-[46rem]"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-texasnavy via-texasnavy/75 to-texasnavy/20"
        aria-hidden="true"
      />
      <div className="absolute inset-0 flex items-end">
        <div className="mx-auto w-full max-w-6xl px-6 pb-16 sm:pb-20">
          <span className="w-fit rounded-full border border-star/40 bg-star/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-star">
            Designed in Texas
          </span>
          <h1 className="mt-4 max-w-2xl font-display text-5xl leading-[1.05] tracking-wide text-cream sm:text-6xl md:text-7xl">
            Your Whole Bag,
            <br />
            <span className="text-star">Out of your Pocket...</span>
          </h1>
          <p className="mt-4 max-w-md text-lg text-cream/80">
            The Texas Tee Caddy holds your tees, divot tool, and a magnetic
            ball marker in a single hand-stitched leather holster — stamped
            with the Lone Star and built to outlast the round.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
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
      </div>
    </section>
  );
}

export default Hero;
