const moments = [
  {
    step: "01",
    title: "Tee It Up",
    description: "Three tees ride upright in snug leather loops. Pull one without looking down.",
    image: "/images/ttc-oncourse-tee.webp",
    alt: "Golfer pulling a tee from the Texas Tee Caddy on his belt, driver in hand",
  },
  {
    step: "02",
    title: "Fix Your Mark",
    description: "The Lone Star divot tool slides out of its sleeve to repair the green.",
    image: "/images/ttc-oncourse-divot.webp",
    alt: "Golfer kneeling on the green repairing a ball mark with the star-cut divot tool",
  },
  {
    step: "03",
    title: "Mark Your Ball",
    description: "The magnetic ball marker pops off the face and snaps back when you're done.",
    image: "/images/ttc-oncourse-marker.webp",
    alt: "Golfer placing the ball marker behind his ball on the green near the flag",
  },
];

function OnCourse() {
  return (
    <section id="on-course" className="scroll-mt-20 bg-leather-900 py-20 text-cream sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-star">
            On the course
          </span>
          <h2 className="mt-3 font-display text-4xl tracking-wide sm:text-5xl">
            Clips to Your Belt. Ready Before You Are.
          </h2>
          <p className="mt-4 text-cream/75">
            Everything you reach for between the tee box and the cup, right at
            your hip.
          </p>
        </div>

        <ol className="mt-14 grid gap-8 md:grid-cols-3">
          {moments.map((m) => (
            <li key={m.step} className="group">
              <div className="overflow-hidden rounded-3xl border border-cream/10">
                <img
                  src={m.image}
                  alt={m.alt}
                  width={864}
                  height={1152}
                  loading="lazy"
                  className="aspect-[3/4] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-5 flex items-baseline gap-3">
                <span className="font-display text-3xl text-star">{m.step}</span>
                <h3 className="font-display text-2xl tracking-wide">{m.title}</h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-cream/70">{m.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default OnCourse;
