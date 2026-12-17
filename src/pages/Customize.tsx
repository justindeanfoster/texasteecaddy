import { useEffect, useState, type FormEvent } from "react";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import CaddyPreview from "../components/CaddyPreview";
import {
  colorways,
  included,
  monogramStyles,
  MONOGRAM_MAX,
  threads,
  type MonogramStyleId,
  type ThreadId,
} from "../data/product";
import { reserveDesign, submitWaitlist, type ReserveResult } from "../lib/waitlist";

type Status = "idle" | "submitting" | "success" | "error";

function initialColor() {
  const param = new URLSearchParams(window.location.search).get("color");
  return colorways.some((c) => c.id === param) ? param! : colorways[0].id;
}

function initialThread(): ThreadId | null {
  const param = new URLSearchParams(window.location.search).get("thread");
  return threads.find((t) => t.id === param)?.id ?? null;
}

function Customize() {
  const [colorId, setColorId] = useState(initialColor);
  // null = the leather's standard thread, which follows the leather if it changes.
  const [threadChoice, setThreadChoice] = useState<ThreadId | null>(initialThread);
  const [monogram, setMonogram] = useState("");
  const [styleId, setStyleId] = useState<MonogramStyleId>("serif");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [emailResult, setEmailResult] = useState<ReserveResult | null>(null);
  const [website, setWebsite] = useState(""); // honeypot

  const color = colorways.find((c) => c.id === colorId) ?? colorways[0];
  const style = monogramStyles.find((s) => s.id === styleId) ?? monogramStyles[0];
  const threadId = threadChoice ?? color.stockThread;
  const thread = threads.find((t) => t.id === threadId) ?? threads[0];

  useEffect(() => {
    document.title = "Customize Your Texas Tee Caddy | Monogram & Leather Color";
  }, []);

  // Keep ?color= in the URL so a design can be shared or bookmarked.
  useEffect(() => {
    const url = new URL(window.location.href);
    url.searchParams.set("color", colorId);
    if (threadChoice) url.searchParams.set("thread", threadChoice);
    else url.searchParams.delete("thread");
    window.history.replaceState(null, "", url);
  }, [colorId, threadChoice]);

  function handleMonogram(value: string) {
    setMonogram(value.toUpperCase().replace(/[^A-Z]/g, "").slice(0, MONOGRAM_MAX));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email) return;
    setStatus("submitting");
    const [saved, emailed] = await Promise.all([
      website
        ? Promise.resolve(true)
        : submitWaitlist({
            email,
            color: color.name,
            thread: thread.name,
            monogram: monogram || "(none)",
            monogramStyle: monogram ? style.name : "(none)",
          }),
      reserveDesign({
        email,
        color: color.id,
        thread: threadId,
        monogram,
        monogramStyle: styleId,
        website,
      }),
    ]);
    setEmailResult(emailed);
    setStatus(saved || emailed === "sent" ? "success" : "error");
  }

  return (
    <div className="min-h-screen bg-cream">
      <Nav />
      <main className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-widest text-texasred">
            Make it yours
          </span>
          <h1 className="mt-3 font-display text-5xl tracking-wide text-leather-900 sm:text-6xl">
            Customize Your Caddy
          </h1>
          <p className="mt-3 text-leather-700">
            Pick your leather and thread, then add up to {MONOGRAM_MAX} initials
            pressed into the leather just below the ball marker.
          </p>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          {/* Live preview */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="overflow-hidden rounded-3xl border border-leather-200 bg-white shadow-sm">
              <CaddyPreview color={color} monogram={monogram} style={style} thread={threadId} />
            </div>
            {monogram && (
              <figure className="mt-4">
                <div className="overflow-hidden rounded-2xl border border-leather-200 shadow-sm">
                  <CaddyPreview color={color} monogram={monogram} style={style} thread={threadId} zoom={3} />
                </div>
                <figcaption className="mt-2 text-center text-[11px] font-bold uppercase tracking-widest text-leather-500">
                  Close-up
                </figcaption>
              </figure>
            )}
            <p className="mt-3 text-center text-xs text-leather-600">
              Preview is approximate. Every monogram is pressed by hand.
            </p>
          </div>

          {/* Options */}
          <div className="space-y-8">
            <fieldset>
              <legend className="flex items-baseline gap-2 font-display text-2xl tracking-wide text-leather-900">
                <span className="text-star">1.</span> Leather
              </legend>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {colorways.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setColorId(c.id)}
                    aria-pressed={c.id === colorId}
                    className={`flex items-center gap-3 rounded-2xl border-2 bg-white px-4 py-3 text-left text-sm font-semibold transition ${
                      c.id === colorId
                        ? "border-texasred text-leather-900"
                        : "border-leather-200 text-leather-700 hover:border-leather-400"
                    }`}
                  >
                    <span
                      className="h-7 w-7 shrink-0 rounded-full border-2 border-white shadow ring-1 ring-leather-200"
                      style={{ backgroundColor: c.swatch }}
                    />
                    {c.name}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="flex items-baseline gap-2 font-display text-2xl tracking-wide text-leather-900">
                <span className="text-star">2.</span> Thread
                <span className="font-body text-sm font-semibold normal-case tracking-normal text-leather-700">
                  {thread.name}
                </span>
              </legend>
              <div className="mt-4 grid grid-cols-6 gap-1 sm:gap-2">
                {threads.map((t) => {
                  const stock = t.id === color.stockThread;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setThreadChoice(stock ? null : t.id)}
                      aria-pressed={t.id === threadId}
                      aria-label={`${t.name} thread${stock ? " (standard)" : ""}`}
                      title={`${t.name}${stock ? " (standard)" : ""}`}
                      className="group flex flex-col items-center gap-1"
                    >
                      <span
                        className={`h-10 w-10 rounded-full border-4 border-white shadow-sm transition sm:h-11 sm:w-11 ${
                          t.id === threadId
                            ? "ring-2 ring-texasred"
                            : "ring-1 ring-leather-200 group-hover:ring-leather-400"
                        }`}
                        style={{ backgroundColor: t.swatch }}
                      />
                      <span className="text-center text-[9px] font-bold uppercase leading-tight tracking-wide text-leather-700 sm:text-[10px]">
                        {t.name}
                        <span className={`block font-semibold normal-case tracking-normal text-leather-500 ${stock ? "" : "invisible"}`}>
                          standard
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <fieldset>
              <legend className="flex items-baseline gap-2 font-display text-2xl tracking-wide text-leather-900">
                <span className="text-star">3.</span> Monogram
                <span className="font-body text-xs font-semibold uppercase tracking-widest text-leather-500">
                  Optional
                </span>
              </legend>
              <label htmlFor="monogram" className="sr-only">
                Monogram initials
              </label>
              <input
                id="monogram"
                type="text"
                inputMode="text"
                autoComplete="off"
                autoCapitalize="characters"
                value={monogram}
                onChange={(e) => handleMonogram(e.target.value)}
                placeholder="e.g. JDF"
                maxLength={MONOGRAM_MAX}
                className="mt-4 w-full rounded-2xl border-2 border-leather-200 bg-white px-5 py-4 text-center font-display text-3xl uppercase tracking-[0.3em] text-leather-900 placeholder:text-leather-300 focus:border-texasred focus:outline-none"
              />
              <div className="mt-2 flex justify-between text-xs text-leather-600">
                <span>Letters only, up to {MONOGRAM_MAX}.</span>
                {monogram && (
                  <button
                    type="button"
                    onClick={() => setMonogram("")}
                    className="font-semibold text-texasred hover:underline"
                  >
                    Remove monogram
                  </button>
                )}
              </div>

              <div className="mt-4 grid grid-cols-3 gap-3" role="group" aria-label="Monogram style">
                {monogramStyles.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setStyleId(s.id)}
                    aria-pressed={s.id === styleId}
                    className={`rounded-2xl border-2 bg-white px-3 py-3 transition ${
                      s.id === styleId
                        ? "border-texasred"
                        : "border-leather-200 hover:border-leather-400"
                    }`}
                  >
                    <span
                      className="block text-2xl leading-tight text-leather-900"
                      style={{ fontFamily: s.font, fontWeight: s.weight }}
                    >
                      ABC
                    </span>
                    <span className="mt-1 block text-[11px] font-bold uppercase tracking-widest text-leather-600">
                      {s.name}
                    </span>
                  </button>
                ))}
              </div>
            </fieldset>

            <section
              aria-labelledby="summary-heading"
              className="rounded-3xl bg-leather-800 p-6 text-cream"
            >
              <h2
                id="summary-heading"
                className="flex items-baseline gap-2 font-display text-2xl tracking-wide"
              >
                <span className="text-star">4.</span> Reserve your design
              </h2>
              <dl className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-cream/60">Leather</dt>
                  <dd className="font-semibold">{color.name}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-cream/60">Thread</dt>
                  <dd className="font-semibold">{thread.name}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-cream/60">Monogram</dt>
                  <dd className="font-semibold">
                    {monogram ? `${monogram} · ${style.name}` : "None"}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-cream/60">Includes</dt>
                  <dd className="text-right font-semibold">{included.slice(1).join(", ")}</dd>
                </div>
                <div className="flex justify-between gap-4 border-t border-cream/15 pt-2">
                  <dt className="text-cream/60">Price</dt>
                  <dd className="font-semibold">TBA</dd>
                </div>
              </dl>

              {status === "success" ? (
                <div className="mt-6 rounded-2xl border border-star/40 bg-star/10 px-5 py-4 text-sm text-star">
                  You're on the list for a {color.name} caddy with{" "}
                  {thread.name} thread
                  {monogram ? `, monogrammed ${monogram}` : ""}. We'll email you
                  when it's ready to order.
                  {emailResult === "sent" && (
                    <span className="mt-2 block text-cream/80">
                      We just emailed a picture of your caddy to {email}.
                    </span>
                  )}
                  {emailResult === "failed" && (
                    <span className="mt-2 block text-cream/70">
                      Your reservation is saved, but we couldn't send the confirmation email.
                    </span>
                  )}
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="relative mt-6 flex flex-col gap-3">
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
                  <label htmlFor="customize-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="customize-email"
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
                    className="rounded-full bg-texasred px-7 py-3 text-sm font-bold uppercase tracking-wide text-cream shadow-lg shadow-black/20 transition hover:bg-texasred/90 disabled:opacity-60"
                  >
                    {status === "submitting" ? "Saving..." : "Reserve This Design"}
                  </button>
                  <p className="text-center text-xs text-cream/60">
                    No payment now. We'll save your design and email you at launch.
                  </p>
                </form>
              )}
              {status === "error" && (
                <p className="mt-3 text-sm text-red-300">
                  Something went wrong. Please try again in a moment.
                </p>
              )}
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default Customize;
