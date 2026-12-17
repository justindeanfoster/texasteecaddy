import { useState, type FormEvent } from "react";
import { colorways } from "../data/product";
import { reserveDesign, submitWaitlist, type ReserveResult } from "../lib/waitlist";

type Status = "idle" | "submitting" | "success" | "error";

type Props = {
  colorId: string;
  onColorChange: (id: string) => void;
};

function Waitlist({ colorId, onColorChange }: Props) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [emailResult, setEmailResult] = useState<ReserveResult | null>(null);
  const [website, setWebsite] = useState(""); // honeypot

  const colorName =
    colorways.find((c) => c.id === colorId)?.name ?? colorways[0].name;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email) return;
    setStatus("submitting");

    const [saved, emailed] = await Promise.all([
      website ? Promise.resolve(true) : submitWaitlist({ email, color: colorName }),
      reserveDesign({ email, color: colorId, website }),
    ]);
    setEmailResult(emailed);
    setStatus(saved || emailed === "sent" ? "success" : "error");
  }

  return (
    <section id="waitlist" className="scroll-mt-20 bg-leather-800 py-24 text-cream">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <span className="text-star text-3xl">&#9733;</span>
        <h2 className="mt-4 font-display text-4xl tracking-wide sm:text-5xl">
          Be First in Line
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-cream/80">
          We're finalizing production on the Texas Tee Caddy. Pick your
          leather and join the waitlist for early access.
          No payment now.
        </p>

        {status === "success" ? (
          <div className="mx-auto mt-8 max-w-md rounded-2xl border border-star/40 bg-star/10 px-6 py-5 text-star">
            You're on the list for {colorName}. We'll be in touch soon &mdash;
            thanks for the support!
            {emailResult === "sent" && (
                    <span className="mt-2 block text-cream/80 text-sm">
                      We just emailed a picture of your caddy to {email}.
                    </span>
                  )}
                  {emailResult === "failed" && (
                    <span className="mt-2 block text-cream/70 text-sm">
                      Your reservation is saved, but we couldn't send the confirmation email.
                    </span>
                  )}
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="relative mx-auto mt-8 max-w-md">
            {/* Honeypot: hidden from people, filled in by spam bots. */}
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              className="absolute -left-[9999px] h-px w-px opacity-0"
            />
            <fieldset className="mb-5">
              <legend className="mx-auto text-xs font-bold uppercase tracking-widest text-cream/60">
                Leather color
              </legend>
              <div className="mt-3 flex flex-wrap justify-center gap-2">
                {colorways.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => onColorChange(c.id)}
                    aria-pressed={c.id === colorId}
                    className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                      c.id === colorId
                        ? "border-star bg-star/15 text-cream"
                        : "border-cream/20 text-cream/70 hover:border-cream/50"
                    }`}
                  >
                    <span
                      className="h-3.5 w-3.5 rounded-full border border-cream/40"
                      style={{ backgroundColor: c.swatch }}
                    />
                    {c.name}
                  </button>
                ))}
              </div>
            </fieldset>
            <div className="flex flex-col gap-3 sm:flex-row">
            <label htmlFor="email" className="sr-only">
              Email address
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@email.com"
              className="w-full rounded-full border border-cream/20 bg-leather-900 px-5 py-3 text-sm text-cream placeholder:text-cream/40 focus:border-star focus:outline-none"
            />
            <button
              type="submit"
              disabled={status === "submitting"}
              className="whitespace-nowrap rounded-full bg-texasred px-7 py-3 text-sm font-bold uppercase tracking-wide text-cream transition hover:bg-texasred/90 disabled:opacity-60"
            >
              {status === "submitting" ? "Joining..." : "Join the Waitlist"}
            </button>
            </div>
          </form>
        )}

        <p className="mt-6 text-sm text-cream/70">
          Want your initials on it?{" "}
          <a href={`/customize?color=${colorId}`} className="font-semibold text-star underline-offset-4 hover:underline">
            Design yours with a monogram &rarr;
          </a>
        </p>

        {status === "error" && (
          <p className="mt-4 text-sm text-red-300">
            Something went wrong. Please try again in a moment.
          </p>
        )}
      </div>
    </section>
  );
}

export default Waitlist;
