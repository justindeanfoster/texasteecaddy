import { useEffect, useState } from "react";
import { colorways, galleryExtras, included } from "../data/product";

type Props = {
  colorId: string;
  onColorChange: (id: string) => void;
};

function Product({ colorId, onColorChange }: Props) {
  const color = colorways.find((c) => c.id === colorId) ?? colorways[0];
  const gallery = [{ image: color.image, alt: color.alt }, ...galleryExtras];
  const [active, setActive] = useState(0);

  // Show the colorway photo whenever a new color is picked.
  useEffect(() => setActive(0), [colorId]);

  return (
    <section id="shop" className="scroll-mt-20 bg-cream py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[1.15fr_1fr]">
        {/* Gallery */}
        <div>
          <div className="overflow-hidden rounded-3xl border border-leather-200 bg-white shadow-sm">
            <img
              key={gallery[active].image}
              src={gallery[active].image}
              alt={gallery[active].alt}
              width={1152}
              height={864}
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          <div className="mt-4 grid grid-cols-4 gap-3">
            {gallery.map((g, i) => (
              <button
                key={g.image}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Show image ${i + 1}`}
                className={`overflow-hidden rounded-xl border-2 transition ${
                  i === active
                    ? "border-texasred"
                    : "border-transparent opacity-70 hover:opacity-100"
                }`}
              >
                <img
                  src={g.image}
                  alt=""
                  loading="lazy"
                  className="aspect-square w-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Details */}
        <div className="lg:pt-4">
          <span className="text-xs font-bold uppercase tracking-widest text-texasred">
            The Texas Tee Caddy
          </span>
          <h2 className="mt-3 font-display text-4xl tracking-wide text-leather-900 sm:text-5xl">
            One Caddy. Every Shot.
          </h2>
          <p className="mt-3 text-leather-700">
            A belt-mounted leather caddy that keeps your tees, divot tool, and
            ball marker in the same place every hole.
          </p>

          <p className="mt-6 font-display text-3xl tracking-wide text-leather-900">
            Price TBA
          </p>

          <fieldset className="mt-8">
            <legend className="text-sm font-semibold text-leather-800">
              Leather: <span className="font-bold text-leather-900">{color.name}</span>
            </legend>
            <div className="mt-3 flex gap-3">
              {colorways.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => onColorChange(c.id)}
                  aria-label={c.name}
                  aria-pressed={c.id === color.id}
                  title={c.name}
                  className={`h-11 w-11 rounded-full border-4 shadow-sm transition ${
                    c.id === color.id
                      ? "border-white ring-2 ring-texasred"
                      : "border-white hover:ring-2 hover:ring-leather-300"
                  }`}
                  style={{ backgroundColor: c.swatch }}
                />
              ))}
            </div>
          </fieldset>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={`/customize?color=${color.id}`}
              className="inline-block rounded-full border-2 border-texasred bg-texasred px-6 py-2.5 text-sm font-bold uppercase tracking-wide text-cream transition hover:bg-texasred/90"
            >
              Customize
            </a>
            <a
              href="#waitlist"
              className="inline-block rounded-full border-2 border-leather-800 px-6 py-2.5 text-sm font-bold uppercase tracking-wide text-leather-800 transition hover:bg-leather-800 hover:text-cream"
            >
              Reserve
            </a>
          </div>
          <p className="mt-3 text-xs text-leather-600">
            No payment now. We'll email you when your color is ready to order.
          </p>

          <div className="mt-8 rounded-2xl border border-leather-200 bg-white/70 p-6">
            <h3 className="font-display text-lg tracking-wide text-leather-900">
              What's included
            </h3>
            <ul className="mt-3 grid gap-2 text-sm text-leather-700 sm:grid-cols-2">
              {included.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="text-star">&#9733;</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Product;
