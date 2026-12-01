import { site } from "@/content/site";
import type { RecordKind } from "@/lib/enquiry-store";

/**
 * Tells the practice a request has arrived, through the email provider the
 * environment already names (`RESEND_API_KEY`).
 *
 * Nothing here is required for the site to work: with no key or no recipient
 * the function returns false and the route decides what to tell the visitor.
 * A request must never be acknowledged only because this call was skipped.
 *
 * The visitor confirmation uses the same key and sender, so it only reaches a
 * real inbox once the practice's domain is verified in Resend. Resend refuses
 * to deliver the sandbox sender (`onboarding@resend.dev`) to anyone but the
 * account owner, which is why `NOTIFICATION_FROM_EMAIL` matters.
 */

const ENDPOINT = "https://api.resend.com/emails";
const FROM_FALLBACK = `${site.name} website <onboarding@resend.dev>`;

const SUBJECTS: Record<RecordKind, string> = {
  appointment: "Appointment request",
  enquiry: "Website enquiry"
};

function recipientFor(kind: RecordKind): string {
  const name = kind === "appointment" ? "BOOKING_NOTIFICATION_EMAIL" : "ENQUIRY_NOTIFICATION_EMAIL";
  return process.env[name]?.trim() ?? "";
}

function renderBody(kind: RecordKind, reference: string, fields: Record<string, unknown>): string {
  const lines = Object.entries(fields)
    .filter(([, value]) => typeof value === "string" || typeof value === "number" || typeof value === "boolean")
    .filter(([, value]) => String(value).trim().length > 0)
    .map(([key, value]) => `${key}: ${String(value).slice(0, 1200)}`);

  return [
    `New ${SUBJECTS[kind].toLowerCase()} from the website.`,
    "",
    ...lines,
    "",
    `Reference: ${reference}`,
    `Received: ${new Date().toISOString()}`,
    "",
    "Reply to this person directly. Do not copy clinical details into other systems."
  ].join("\n");
}

export type AcknowledgedKind = RecordKind;

/**
 * The confirmation the visitor receives. It repeats the reference, what happens
 * next and the practice's own crisis wording — never the message they sent, so
 * nothing clinical is echoed back to an inbox.
 */
export function renderAcknowledgement(
  kind: AcknowledgedKind,
  reference: string,
  fields: Record<string, unknown>
): string {
  const rawName =
    typeof fields.fullName === "string"
      ? fields.fullName
      : typeof fields.name === "string"
        ? fields.name
        : "";
  const firstName = rawName.trim().split(/\s+/)[0] ?? "";
  const greeting = firstName ? `Hello ${firstName},` : "Hello,";
  const what =
    kind === "appointment"
      ? "appointment request"
      : "enquiry";

  return [
    greeting,
    "",
    `Thank you for contacting ${site.name}. Your ${what} reached the practice; this message confirms only that it arrived.`,
    "",
    `Reference: ${reference}`,
    "",
    `The team replies during opening hours (${site.hoursSummary}). A request does not confirm an appointment: the practice will contact you to discuss availability.`,
    "",
    `If you would rather speak to someone, call ${site.phones[0]}.`,
    "",
    site.crisis.line,
    site.crisis.note,
    "",
    "If you did not send this request, you can ignore this message.",
    "",
    site.name
  ].join("\n");
}

export async function acknowledgeSubmitter(
  kind: RecordKind,
  reference: string,
  fields: Record<string, unknown>
): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const email = typeof fields.email === "string" ? fields.email.trim() : "";

  if (!apiKey || !email) return false;

  try {
    const response = await fetch(ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from: process.env.NOTIFICATION_FROM_EMAIL?.trim() || FROM_FALLBACK,
        to: [email],
        reply_to: [site.email],
        subject: `We received your ${kind === "appointment" ? "appointment request" : "enquiry"} (${reference})`,
        text: renderAcknowledgement(kind, reference, fields)
      })
    });

    if (!response.ok) {
      console.error("[notify] provider rejected the acknowledgement", response.status);
      return false;
    }

    return true;
  } catch (error) {
    console.error("[notify] could not send the acknowledgement", error);
    return false;
  }
}

export async function notifyStaff(
  kind: RecordKind,
  reference: string,
  fields: Record<string, unknown>
): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const recipient = recipientFor(kind);

  if (!apiKey || !recipient) return false;

  try {
    const response = await fetch(ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from: process.env.NOTIFICATION_FROM_EMAIL?.trim() || FROM_FALLBACK,
        to: [recipient],
        subject: `${SUBJECTS[kind]} ${reference}`,
        text: renderBody(kind, reference, fields)
      })
    });

    if (!response.ok) {
      console.error("[notify] provider rejected the notification", response.status);
      return false;
    }

    return true;
  } catch (error) {
    console.error("[notify] could not reach the email provider", error);
    return false;
  }
}
