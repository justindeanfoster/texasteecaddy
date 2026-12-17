/**
 * POST /api/reserve
 * Body: { email, color, thread?, monogram?, monogramStyle?, website? (honeypot) }
 *
 * Renders the customer's caddy design and emails it to them via Resend.
 * Only accepts known option ids, so it can't be used to send arbitrary content.
 *
 * Env: RESEND_API_KEY, RESERVE_FROM_EMAIL (required)
 *      RESERVE_NOTIFY_EMAIL (optional: you get a copy of each reservation)
 *      RESERVE_REPLY_TO (optional)
 */
import {
  colorways,
  monogramStyles,
  threads,
  MONOGRAM_MAX,
  type MonogramStyleId,
  type ThreadId,
} from "../src/data/product.js";
import { renderDesign } from "./_lib/render.js";
import { esc, reservationEmail } from "./_lib/email.js";

const json = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });

// Best-effort throttle. It's per server instance, so pair it with a Vercel
// Firewall rate-limit rule on /api/reserve for real protection.
const hits = new Map<string, number[]>();
function throttled(key: string, limit: number, windowMs: number) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > limit;
}

const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[a-z]{2,}$/i;

async function handle(request: Request): Promise<Response> {
  if (request.method !== "POST") return json(405, { ok: false, reason: "method_not_allowed" });

  const url = new URL(request.url);
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== url.host) return json(403, { ok: false, reason: "bad_origin" });

  const raw = await request.text();
  if (raw.length > 2000) return json(413, { ok: false, reason: "too_large" });
  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw);
  } catch {
    return json(400, { ok: false, reason: "bad_json" });
  }

  // Honeypot: real visitors never fill this hidden field. Pretend success for bots.
  if (typeof body.website === "string" && body.website.trim()) return json(200, { ok: true });

  const email = typeof body.email === "string" ? body.email.trim() : "";
  if (email.length > 254 || !EMAIL_RE.test(email)) return json(400, { ok: false, reason: "bad_email" });

  const color = colorways.find((c) => c.id === body.color);
  if (!color) return json(400, { ok: false, reason: "bad_color" });

  const thread: ThreadId = threads.find((t) => t.id === body.thread)?.id ?? color.stockThread;
  const monogram = typeof body.monogram === "string" ? body.monogram.toUpperCase() : "";
  if (!new RegExp(`^[A-Z]{0,${MONOGRAM_MAX}}$`).test(monogram)) return json(400, { ok: false, reason: "bad_monogram" });
  const style = monogramStyles.find((s) => s.id === body.monogramStyle) ?? monogramStyles[0];

  const ip = (request.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  if (throttled(`ip:${ip}`, 5, 10 * 60_000) || throttled(`to:${email.toLowerCase()}`, 3, 60 * 60_000)) {
    return json(429, { ok: false, reason: "rate_limited" });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESERVE_FROM_EMAIL;
  if (!apiKey || !from) return json(503, { ok: false, reason: "email_not_configured" });

  const site = `${url.protocol}//${url.host}`;
  const params = new URLSearchParams({ color: color.id });
  if (thread !== color.stockThread) params.set("thread", thread);
  const threadName = threads.find((t) => t.id === thread)!.name;

  let image: Buffer;
  try {
    image = await renderDesign(
      { color, thread, monogram, monogramStyle: style.id as MonogramStyleId },
      site
    );
  } catch (err) {
    console.error("reserve: render failed", err);
    return json(500, { ok: false, reason: "render_failed" });
  }

  const cid = "caddy-design";
  const message = reservationEmail({
    leather: color.name,
    thread: threadName,
    monogram,
    monogramStyle: style.name,
    imageCid: cid,
    siteUrl: site,
    customizeUrl: `${site}/customize?${params}`,
  });
  const attachment = {
    filename: "texas-tee-caddy.jpg",
    content: image.toString("base64"),
    content_type: "image/jpeg",
    content_id: cid,
  };

  const send = (payload: Record<string, unknown>) =>
    fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

  const res = await send({
    from,
    to: [email],
    reply_to: process.env.RESERVE_REPLY_TO || undefined,
    subject: message.subject,
    html: message.html,
    text: message.text,
    attachments: [attachment],
  });
  if (!res.ok) {
    console.error("reserve: Resend error", res.status, await res.text());
    return json(502, { ok: false, reason: "send_failed" });
  }

  const notify = process.env.RESERVE_NOTIFY_EMAIL;
  if (notify) {
    const design = `${color.name} leather, ${threadName} thread, monogram ${monogram ? `${monogram} (${style.name})` : "none"}`;
    await send({
      from,
      to: [notify],
      reply_to: email,
      subject: `New reservation: ${email}`,
      html: `<p><strong>${esc(email)}</strong> reserved: ${esc(design)}.</p><img src="cid:${cid}" width="552" style="max-width:100%;border-radius:8px">`,
      text: `${email} reserved: ${design}.`,
      attachments: [attachment],
    }).catch((err) => console.error("reserve: notify failed", err));
  }

  return json(200, { ok: true });
}

export default {
  async fetch(request: Request) {
    try {
      return await handle(request);
    } catch (err) {
      console.error("reserve: unexpected error", err);
      return json(500, { ok: false, reason: "server_error" });
    }
  },
};
