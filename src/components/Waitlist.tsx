import { useState, type FormEvent } from "react";

const FORM_ENDPOINT = import.meta.env.VITE_WAITLIST_ENDPOINT as
  | string
  | undefined;

type Status = "idle" | "submitting" | "success" | "error";

function Waitlist() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email) return;
    setStatus("submitting");

    if (!FORM_ENDPOINT) {
      setStatus("success");
      return;
    }

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ email }),
      });
      setStatus(response.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="waitlist" className="bg-leather-800 py-24 text-cream">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <span className="text-star text-3xl">&#9733;</span>
        <h2 className="mt-4 font-display text-4xl tracking-wide sm:text-5xl">
          Be First in Line
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-cream/80">
          We're finalizing production on the Texas Tee Caddy. Join the
          waitlist for early access, launch pricing, and updates as we bring
          it to the course.
        </p>

        {status === "success" ? (
          <div className="mx-auto mt-8 max-w-md rounded-2xl border border-star/40 bg-star/10 px-6 py-5 text-star">
            You're on the list. We'll be in touch soon &mdash; thanks for the
            support!
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
          >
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
          </form>
        )}

        {status === "error" && (
          <p className="mt-4 text-sm text-texasred">
            Something went wrong. Please try again in a moment.
          </p>
        )}
      </div>
    </section>
  );
}

export default Waitlist;
