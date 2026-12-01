import { site } from "@/content/site";
import type { RecordKind } from "@/lib/enquiry-store";

/**
 * Tells the practice a request has arrived, through the email provider the
 * environment already names (`RESEND_API_KEY`).
 *
 * Nothing here is required for the site to work: with no key or no recipient
 * the function returns false and the route decides what to tell the visitor.
 * A request must never be acknowledged only because this call was skipped.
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
