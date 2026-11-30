import { NextResponse } from "next/server";
import { appendRecord } from "@/lib/enquiry-store";
import {
  clientKey,
  isHoneypotFilled,
  isSameOrigin,
  newReference,
  rateLimit,
  validateAppointment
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

  // Silently accept honeypot submissions so bots do not learn the rule.
  if (isHoneypotFilled(data)) {
    return NextResponse.json({ ok: true, status: "PENDING_REVIEW", reference: newReference("EQ") }, { status: 201 });
  }

  if (!rateLimit(`appointments:${clientKey(request)}`)) {
    return NextResponse.json(
      { error: "Too many requests. Please try again later or call the practice." },
      { status: 429 }
    );
  }

  const result = validateAppointment(data);
  if (!result.ok) {
    return NextResponse.json(
      { error: "Please check the highlighted fields.", errors: result.errors },
      { status: 400 }
    );
  }

  // result.value holds only normalised, length-limited fields.
  // Notification and audit logging still need a provider decision.
  const reference = newReference("EQ");
  await appendRecord("appointment", reference, result.value);

  return NextResponse.json(
    {
      ok: true,
      status: "PENDING_REVIEW",
      reference,
      message: "Request received for staff review."
    },
    { status: 201 }
  );
}
