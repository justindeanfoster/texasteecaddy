const FORM_ENDPOINT = import.meta.env.VITE_WAITLIST_ENDPOINT as
  | string
  | undefined;

/** Posts a waitlist signup. Resolves true on success. */
export async function submitWaitlist(
  payload: Record<string, string>
): Promise<boolean> {
  if (!FORM_ENDPOINT) return true; // local dev: pretend it worked
  try {
    const response = await fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
    });
    return response.ok;
  } catch {
    return false;
  }
}

export type ReserveResult = "sent" | "unavailable" | "failed";

/**
 * Emails the customer a picture of their reserved caddy (see /api/reserve).
 * "unavailable" means the email service isn't set up (or we're on `npm run dev`,
 * which doesn't run /api); the reservation itself still counts.
 */
export async function reserveDesign(payload: {
  email: string;
  color: string;
  thread?: string;
  monogram?: string;
  monogramStyle?: string;
  website?: string;
}): Promise<ReserveResult> {
  try {
    const response = await fetch("/api/reserve", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (response.ok) return "sent";
    if (response.status === 404 || response.status === 503) return "unavailable";
    return "failed";
  } catch {
    return "unavailable";
  }
}
