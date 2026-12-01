/**
 * Short-lived duplicate guard for the two request forms.
 *
 * A slow response invites a second click, and a retry after a timeout can send
 * the same enquiry twice — staff then answer the same person twice. The browser
 * generates a key per submission and repeats it on retries, so the second
 * request returns the first response instead of sending another email.
 *
 * Like the rate limiter in `validation.ts`, the map lives in one process: an
 * instance cannot see a retry that landed on another instance, and a restart
 * forgets every key. The durable version of this is a unique constraint in the
 * database that will replace `.data/`.
 */

const TTL_MS = 10 * 60 * 1000;
const MAX_ENTRIES = 2_000;

type Stored = { at: number; status: number; body: unknown };

const submissions = new Map<string, Stored>();

export function idempotencyKey(request: Request): string {
  return (request.headers.get("idempotency-key") ?? "").trim().slice(0, 100);
}

export function recallSubmission(key: string): { status: number; body: unknown } | null {
  if (!key) return null;

  const hit = submissions.get(key);
  if (!hit) return null;

  if (Date.now() - hit.at > TTL_MS) {
    submissions.delete(key);
    return null;
  }

  return { status: hit.status, body: hit.body };
}

export function rememberSubmission(key: string, status: number, body: unknown): void {
  if (!key) return;

  // A public form can grow this map faster than the TTL empties it; dropping
  // everything at the cap is harmless because a forgotten key only means a
  // duplicate is allowed through.
  if (submissions.size >= MAX_ENTRIES) submissions.clear();

  submissions.set(key, { at: Date.now(), status, body });
}
