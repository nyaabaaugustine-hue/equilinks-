import { NextResponse } from "next/server";
import { site } from "@/content/site";
import { appendRecord } from "@/lib/enquiry-store";
import { idempotencyKey, recallSubmission, rememberSubmission } from "@/lib/idempotency";
import { acknowledgeSubmitter, notifyStaff } from "@/lib/notify";
import {
  clientKey,
  isHoneypotFilled,
  isSameOrigin,
  newReference,
  rateLimit,
  validateEnquiry
} from "@/lib/validation";

const MAX_BODY_BYTES = 16_384;

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ error: "Request blocked." }, { status: 403 });
  }

  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    return NextResponse.json({ error: "Unsupported content type." }, { status: 415 });
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "Request too large." }, { status: 413 });
  }

  let data: Record<string, unknown>;
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("invalid");
    data = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // A retry of a request this instance already answered must not send a second
  // email. The browser repeats its key; see `src/lib/idempotency.ts` for the
  // limits of an in-process guard.
  const submissionKey = idempotencyKey(request);
  const duplicate = recallSubmission(submissionKey);
  if (duplicate) {
    return NextResponse.json(duplicate.body, { status: duplicate.status });
  }

  if (isHoneypotFilled(data)) {
    return NextResponse.json({ ok: true, status: "RECEIVED", reference: newReference("EN") }, { status: 201 });
  }

  if (!rateLimit(`enquiries:${clientKey(request)}`)) {
    return NextResponse.json(
      { error: "Too many messages. Please try again later or call the practice." },
      { status: 429 }
    );
  }

  const result = validateEnquiry(data);
  if (!result.ok) {
    return NextResponse.json(
      { error: "Please check the highlighted fields.", errors: result.errors },
      { status: 400 }
    );
  }

  const reference = newReference("EN");
  const stored = await appendRecord("enquiry", reference, result.value);
  const notified = await notifyStaff("enquiry", reference, result.value);

  if (!stored && !notified) {
    console.error("[enquiries] request was neither stored nor delivered", { reference });
    return NextResponse.json(
      { error: `We could not send your message. Please call the practice on ${site.phones[0]}.` },
      { status: 503 }
    );
  }

  // Best effort: a confirmation the visitor did not receive must not turn a
  // delivered request into an error.
  await acknowledgeSubmitter("enquiry", reference, result.value);

  const body = { ok: true, status: "RECEIVED", reference, message: "Enquiry received." };
  rememberSubmission(submissionKey, 201, body);

  return NextResponse.json(body, { status: 201 });
}
