/** Confirmation email for a reservation. Values are escaped; the image is attached inline (cid). */

export const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export type EmailDetails = {
  leather: string;
  thread: string;
  monogram: string; // "" = none
  monogramStyle: string;
  imageCid: string;
  siteUrl: string;
  customizeUrl: string;
};

export function reservationEmail(d: EmailDetails) {
  const monogramLine = d.monogram ? `${esc(d.monogram)} &middot; ${esc(d.monogramStyle)}` : "None";
  const rows = [
    ["Leather", esc(d.leather)],
    ["Thread", esc(d.thread)],
    ["Monogram", monogramLine],
  ]
    .map(
      ([k, v]) => `<tr>
        <td style="padding:8px 0;border-bottom:1px solid #eadccb;color:#835434;font-size:14px;">${k}</td>
        <td style="padding:8px 0;border-bottom:1px solid #eadccb;color:#332018;font-size:14px;font-weight:700;text-align:right;">${v}</td>
      </tr>`
    )
    .join("");

  const html = `<!doctype html>
<html><body style="margin:0;padding:0;background:#f7efe3;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f7efe3;">
  <tr><td align="center" style="padding:24px 12px;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:16px;overflow:hidden;font-family:Helvetica,Arial,sans-serif;">
      <tr><td style="background:#1c2b3a;padding:18px 24px;color:#f7efe3;font-size:18px;font-weight:700;letter-spacing:2px;">
        <span style="color:#c9a86a;">&#9733;</span>&nbsp;TEXAS TEE CADDY
      </td></tr>
      <tr><td style="padding:28px 24px 8px;">
        <p style="margin:0;color:#b5312f;font-size:12px;font-weight:700;letter-spacing:2px;text-transform:uppercase;">Reservation confirmed</p>
        <h1 style="margin:8px 0 0;color:#332018;font-size:26px;line-height:1.2;">You're on the list.</h1>
        <p style="margin:12px 0 0;color:#68412c;font-size:15px;line-height:1.5;">Thanks for reserving a Texas Tee Caddy. Here's the one you designed:</p>
      </td></tr>
      <tr><td style="padding:16px 24px 0;">
        <img src="cid:${d.imageCid}" width="552" alt="Your Texas Tee Caddy: ${esc(d.leather)} leather, ${esc(d.thread)} thread${d.monogram ? `, monogrammed ${esc(d.monogram)}` : ""}" style="display:block;width:100%;max-width:552px;height:auto;border-radius:12px;border:1px solid #eadccb;">
      </td></tr>
      <tr><td style="padding:16px 24px 0;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows}</table>
      </td></tr>
      <tr><td style="padding:20px 24px 8px;">
        <p style="margin:0;color:#68412c;font-size:15px;line-height:1.5;"><strong style="color:#332018;">What happens next:</strong> we're finalizing production. We'll email you when your caddy is ready to order. No payment has been taken.</p>
      </td></tr>
      <tr><td style="padding:12px 24px 28px;">
        <a href="${esc(d.customizeUrl)}" style="display:inline-block;background:#b5312f;color:#f7efe3;text-decoration:none;font-size:13px;font-weight:700;letter-spacing:1px;text-transform:uppercase;padding:12px 22px;border-radius:999px;">View your design</a>
      </td></tr>
      <tr><td style="background:#f0e3d5;padding:16px 24px;color:#835434;font-size:12px;line-height:1.5;">
        Handcrafted in Texas &middot; <a href="${esc(d.siteUrl)}" style="color:#835434;">${esc(d.siteUrl.replace(/^https?:\/\//, ""))}</a><br>
        You're receiving this because this address was used to reserve a caddy. If that wasn't you, you can ignore this email.
      </td></tr>
    </table>
  </td></tr>
</table>
</body></html>`;

  const text = [
    "Reservation confirmed. You're on the list.",
    "",
    "Thanks for reserving a Texas Tee Caddy. Your design:",
    `  Leather:  ${d.leather}`,
    `  Thread:   ${d.thread}`,
    `  Monogram: ${d.monogram ? `${d.monogram} (${d.monogramStyle})` : "None"}`,
    "",
    "What happens next: we're finalizing production. We'll email you when your caddy is ready to order. No payment has been taken.",
    "",
    `View your design: ${d.customizeUrl}`,
    "",
    "If you didn't make this reservation, you can ignore this email.",
  ].join("\n");

  return { subject: "Your Texas Tee Caddy is reserved", html, text };
}
