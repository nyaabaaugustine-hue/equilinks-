import { bookingServices } from "@/content/services";

export type FieldErrors = Record<string, string>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^\+?[0-9][0-9\s().-]{6,24}$/;
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

const APPOINTMENT_FORMATS = ["In-person", "Online", "Discuss with the team"] as const;
const APPOINTMENT_TIMES = ["No preference", "Morning (9 AM – 12 PM)", "Afternoon (12 PM – 5 PM)"] as const;
const CONTACT_METHODS = ["Phone call", "WhatsApp", "Email"] as const;

/** The booking form offers 90 days ahead; the server enforces the same window. */
export const BOOKING_WINDOW_DAYS = 90;

export function text(value: unknown, max = 200): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export function isEmail(value: string): boolean {
  return EMAIL_PATTERN.test(value);
}

function isConsent(value: unknown): boolean {
  return value === "yes" || value === "on" || value === true || value === "true";
}

/** Keeps a preference inside the options the form actually offers. */
function oneOf<T extends string>(value: string, allowed: readonly T[], fallback: T): T {
  return (allowed as readonly string[]).includes(value) ? (value as T) : fallback;
}

/** A real calendar date in `YYYY-MM-DD`, not merely a string of that shape. */
function isCalendarDate(value: string): boolean {
  if (!DATE_PATTERN.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

/** Rejects an impossible date, a past date and anything past the booking window. */
export function isWithinBookingWindow(value: string, now = new Date()): boolean {
  if (!isCalendarDate(value)) return false;

  const today = now.toISOString().slice(0, 10);
  const latest = new Date(now);
  latest.setUTCDate(latest.getUTCDate() + BOOKING_WINDOW_DAYS);

  return value >= today && value <= latest.toISOString().slice(0, 10);
}

export type AppointmentInput = {
  fullName: string;
  email: string;
  phone: string;
  service: string;
  format: string;
  preferredDate: string;
  preferredTime: string;
  contactMethod: string;
  message: string;
  consent: boolean;
};

export function validateAppointment(input: Record<string, unknown>): {
  ok: boolean;
  errors: FieldErrors;
  value: AppointmentInput;
} {
  const errors: FieldErrors = {};

  const fullName = text(input.fullName, 100);
  const email = text(input.email, 254).toLowerCase();
  const phone = text(input.phone, 32);
  const service = text(input.service, 80);
  // The three preference fields are pinned to the options the form offers; an
  // unrecognised value becomes the neutral default instead of being stored.
  const format = oneOf(text(input.format, 40), APPOINTMENT_FORMATS, "Discuss with the team");
  const preferredDate = text(input.preferredDate, 10);
  const preferredTime = oneOf(text(input.preferredTime, 40), APPOINTMENT_TIMES, "No preference");
  const contactMethod = oneOf(text(input.contactMethod, 40), CONTACT_METHODS, "Phone call");
  const message = text(input.message, 1000);
  const consent = isConsent(input.consent);

  if (fullName.length < 2) errors.fullName = "Please enter your full name.";
  if (!isEmail(email)) errors.email = "Please enter a valid email address.";
  if (!PHONE_PATTERN.test(phone)) errors.phone = "Please enter a phone number we can reach you on.";
  if (!(bookingServices as readonly string[]).includes(service)) errors.service = "Please choose a service.";
  if (!isWithinBookingWindow(preferredDate)) {
    errors.preferredDate = `Please choose a date within the next ${BOOKING_WINDOW_DAYS} days.`;
  }
  if (!consent) errors.consent = "Please confirm that we may contact you about this request.";

  return {
    ok: Object.keys(errors).length === 0,
    errors,
    value: {
      fullName,
      email,
      phone,
      service,
      format,
      preferredDate,
      preferredTime,
      contactMethod,
      message,
      consent
    }
  };
}

export type EnquiryInput = {
  name: string;
  email: string;
  interest: string;
  organisation: string;
  organisationSize: string;
  sector: string;
  message: string;
  consent: boolean;
};

export function validateEnquiry(input: Record<string, unknown>): {
  ok: boolean;
  errors: FieldErrors;
  value: EnquiryInput;
} {
  const errors: FieldErrors = {};

  const name = text(input.name, 100);
  const email = text(input.email, 254).toLowerCase();
  const interest = text(input.interest, 80) || "General enquiry";
  const organisation = text(input.organisation, 120);
  const organisationSize = text(input.organisationSize, 40);
  const sector = text(input.sector, 80);
  const message = text(input.message, 1000);
  const consent = isConsent(input.consent);

  if (name.length < 2) errors.name = "Please enter your name.";
  if (!isEmail(email)) errors.email = "Please enter a valid email address.";
  if (message.length < 10) errors.message = "Please add a short message so the team can help.";
  if (!consent) errors.consent = "Please confirm that we may contact you about this enquiry.";

  return {
    ok: Object.keys(errors).length === 0,
    errors,
    value: { name, email, interest, organisation, organisationSize, sector, message, consent }
  };
}

/**
 * A best-effort limiter. The map lives in one process, so a serverless or
 * multi-instance host gives every instance its own budget; a durable limit
 * belongs at the edge. This raises the cost of casual abuse and nothing more.
 */
const hits = new Map<string, number[]>();

export function rateLimit(key: string, limit = 6, windowMs = 10 * 60 * 1000): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((stamp) => now - stamp < windowMs);
  recent.push(now);

  if (hits.size > 5000) hits.clear();
  hits.set(key, recent);

  return recent.length <= limit;
}

export function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  const candidate = forwarded?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "";
  return candidate || "unknown";
}

export function isSameOrigin(request: Request): boolean {
  // Browsers label the request themselves; trust that label first, because a
  // forged Origin is exactly what a cross-site attempt would send.
  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite && fetchSite !== "same-origin" && fetchSite !== "same-site" && fetchSite !== "none") {
    return false;
  }

  const host = request.headers.get("host") ?? new URL(request.url).host;
  if (!host) return false;

  const source = request.headers.get("origin") ?? request.headers.get("referer");

  // No Origin and no Referer: a non-browser client. The forms are JSON-only and
  // carry no cookies, so there is no session for a cross-site request to ride.
  if (!source) return true;

  try {
    return new URL(source).host === host;
  } catch {
    return false;
  }
}

export function newReference(prefix: string): string {
  // A timestamp repeated whenever two requests landed in the same millisecond,
  // and the sequence was easy to guess. A random suffix is neither.
  const random = crypto.randomUUID().replace(/-/g, "").slice(0, 10).toUpperCase();
  return `${prefix}-${random}`;
}

export function isHoneypotFilled(input: Record<string, unknown>): boolean {
  return text(input.companyWebsite, 200).length > 0;
}
