/**
 * A submission cap in front of both form endpoints.
 *
 * Why this exists: the honeypot and the elapsed-time check in validate.ts are
 * both supplied by the client, so a script that posts straight to the endpoint
 * skips them entirely. Email is the only copy of a lead in this deployment and
 * Gmail stops accepting at roughly 500 messages a day, so an unthrottled
 * endpoint can quietly take lead delivery down for the rest of the day — the
 * failure nobody notices, because the symptom is silence.
 *
 * What it is honestly not: a distributed rate limiter. Vercel functions hold no
 * shared state, so each warm instance counts on its own and a cold start begins
 * at zero. A burst spread across many instances is therefore throttled less
 * than these numbers suggest. It is defence in depth that costs nothing and no
 * external service; a determined flood still wants a Vercel Firewall rule,
 * which is configured in the dashboard rather than here.
 *
 * The address is used as an in-memory counter key for the lifetime of the
 * instance and is never written to the notification email — see the commit that
 * removed IP and user-agent from the message body.
 */

/** Per address: enough for a genuine correction and resubmit, not a script. */
const PER_IP_MAX = 5;
const PER_IP_WINDOW_MS = 10 * 60 * 1000;

/**
 * Per instance, all addresses together. The real purpose of this one is the
 * mailbox quota rather than abuse: it caps what any single instance can spend
 * of the day's sending allowance.
 */
const GLOBAL_MAX = 30;
const GLOBAL_WINDOW_MS = 60 * 60 * 1000;

interface Window { count: number; resetAt: number }

const perIp = new Map<string, Window>();
let global: Window = { count: 0, resetAt: 0 };

/** Keeps the map from growing without bound on a long-lived instance. */
const prune = (now: number): void => {
  if (perIp.size < 1000) return;
  for (const [key, w] of perIp) if (w.resetAt <= now) perIp.delete(key);
};

const bump = (w: Window | undefined, now: number, windowMs: number): Window =>
  !w || w.resetAt <= now
    ? { count: 1, resetAt: now + windowMs }
    : { count: w.count + 1, resetAt: w.resetAt };

export interface Verdict {
  /** True when the caller should be refused. */
  limited: boolean;
  /** Seconds until the window clears, for the Retry-After header. */
  retryAfter: number;
}

/**
 * Counts one submission against both windows and says whether to refuse it.
 *
 * Called after the honeypot and validation so that malformed and obviously
 * automated posts do not consume a legitimate visitor's allowance, and before
 * the message is sent so that a refusal costs no mail quota.
 */
export function rateLimit(ip: string, now: number = Date.now()): Verdict {
  prune(now);

  global = bump(global, now, GLOBAL_WINDOW_MS);
  if (global.count > GLOBAL_MAX) {
    return { limited: true, retryAfter: Math.ceil((global.resetAt - now) / 1000) };
  }

  // An empty address means the proxy header was missing; fall back to the
  // global counter alone rather than lumping every such caller into one key.
  if (!ip) return { limited: false, retryAfter: 0 };

  const next = bump(perIp.get(ip), now, PER_IP_WINDOW_MS);
  perIp.set(ip, next);
  if (next.count > PER_IP_MAX) {
    return { limited: true, retryAfter: Math.ceil((next.resetAt - now) / 1000) };
  }

  return { limited: false, retryAfter: 0 };
}

/** Test seam: both windows are module state, so a test must be able to clear it. */
export const __reset = (): void => {
  perIp.clear();
  global = { count: 0, resetAt: 0 };
};
