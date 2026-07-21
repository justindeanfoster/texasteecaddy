function InAction() {
  return (
    <section className="relative overflow-hidden bg-leather-900">
      <img
        src="/images/ttc-inaction.jpg"
        alt="Texas Tee Caddy clipped to a golfer's belt on the course"
        className="h-[32rem] w-full object-cover opacity-90 sm:h-[36rem]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-leather-900 via-leather-900/20 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 px-6 pb-12">
        <div className="mx-auto max-w-6xl">
          <span className="text-xs font-bold uppercase tracking-widest text-star">
            On the course
          </span>
          <h2 className="mt-2 max-w-xl font-display text-3xl tracking-wide text-cream sm:text-4xl">
            Clips to Your Belt. Ready Before You Are.
          </h2>
        </div>
      </div>
    </section>
  );
}

export default InAction;
