import { describe, expect, it } from "vitest";
import { bookingServices } from "@/content/services";
import {
  isHoneypotFilled,
  isSameOrigin,
  newReference,
  rateLimit,
  validateAppointment,
  validateEnquiry
} from "@/lib/validation";

/** Keeps the fixture inside the booking window whenever the suite runs. */
const inDays = (days: number) => new Date(Date.now() + days * 86_400_000).toISOString().slice(0, 10);

const appointment = {
  fullName: "Ama Mensah",
  email: "  AMA@Example.com ",
  phone: "+233 24 444 4594",
  service: bookingServices[0],
  format: "Online",
  preferredDate: inDays(14),
  preferredTime: "Morning (9 AM – 12 PM)",
  contactMethod: "Email",
  message: "I would like to ask about availability.",
  consent: "yes"
};

const enquiry = {
  name: "Kofi Boateng",
  email: "kofi@example.com",
  message: "Please tell me more about your workplace support.",
  consent: "yes"
};

describe("validateAppointment", () => {
  it("accepts a complete request and normalises the contact fields", () => {
    const result = validateAppointment(appointment);
    expect(result.ok).toBe(true);
    expect(result.errors).toEqual({});
    expect(result.value.email).toBe("ama@example.com");
  });

  it("rejects an address that is not an email", () => {
    const result = validateAppointment({ ...appointment, email: "ama@" });
    expect(result.ok).toBe(false);
    expect(result.errors.email).toBeDefined();
  });

  it("rejects a phone number it cannot dial", () => {
    const result = validateAppointment({ ...appointment, phone: "call me" });
    expect(result.ok).toBe(false);
    expect(result.errors.phone).toBeDefined();
  });

  it("rejects a service that is not in the booking catalogue", () => {
    const result = validateAppointment({ ...appointment, service: "Astrology" });
    expect(result.ok).toBe(false);
    expect(result.errors.service).toBeDefined();
  });

  it("rejects a missing or malformed preferred date", () => {
    const result = validateAppointment({ ...appointment, preferredDate: "20/12/2026" });
    expect(result.ok).toBe(false);
    expect(result.errors.preferredDate).toBeDefined();
  });

  it("requires explicit permission to make contact", () => {
    const result = validateAppointment({ ...appointment, consent: "" });
    expect(result.ok).toBe(false);
    expect(result.errors.consent).toBeDefined();
  });

  it("keeps a free-text message inside the stored length", () => {
    const result = validateAppointment({ ...appointment, message: "x".repeat(4000) });
    expect(result.ok).toBe(true);
    expect(result.value.message).toHaveLength(1000);
  });

  it("falls back to a neutral format when none is chosen", () => {
    const result = validateAppointment({ ...appointment, format: "" });
    expect(result.ok).toBe(true);
    expect(result.value.format).toBe("Discuss with the team");
  });

  it("does not coerce a non-string field into a value", () => {
    const result = validateAppointment({ ...appointment, fullName: 42 });
    expect(result.ok).toBe(false);
    expect(result.errors.fullName).toBeDefined();
  });

  it("rejects a preferred date that has already passed", () => {
    const result = validateAppointment({ ...appointment, preferredDate: inDays(-1) });
    expect(result.ok).toBe(false);
    expect(result.errors.preferredDate).toBeDefined();
  });

  it("rejects a preferred date beyond the booking window", () => {
    const result = validateAppointment({ ...appointment, preferredDate: inDays(120) });
    expect(result.ok).toBe(false);
    expect(result.errors.preferredDate).toBeDefined();
  });

  it("rejects a date that is not a real calendar day", () => {
    const result = validateAppointment({ ...appointment, preferredDate: "2027-02-30" });
    expect(result.ok).toBe(false);
    expect(result.errors.preferredDate).toBeDefined();
  });

  it("replaces a format, time or contact method the form never offers", () => {
    const result = validateAppointment({
      ...appointment,
      format: "Carrier pigeon",
      preferredTime: "Midnight",
      contactMethod: "Pigeon post"
    });
    expect(result.ok).toBe(true);
    expect(result.value.format).toBe("Discuss with the team");
    expect(result.value.preferredTime).toBe("No preference");
    expect(result.value.contactMethod).toBe("Phone call");
  });
});

describe("validateEnquiry", () => {
  it("accepts a general enquiry and fills in its interest", () => {
    const result = validateEnquiry(enquiry);
    expect(result.ok).toBe(true);
    expect(result.value.interest).toBe("General enquiry");
  });

  it("asks for a message long enough to act on", () => {
    const result = validateEnquiry({ ...enquiry, message: "Hi" });
    expect(result.ok).toBe(false);
    expect(result.errors.message).toBeDefined();
  });

  it("requires consent", () => {
    const result = validateEnquiry({ ...enquiry, consent: undefined });
    expect(result.ok).toBe(false);
    expect(result.errors.consent).toBeDefined();
  });
});

describe("isHoneypotFilled", () => {
  it("treats a filled hidden field as a bot submission", () => {
    expect(isHoneypotFilled({ companyWebsite: "https://spam.example" })).toBe(true);
  });

  it("stays quiet when the hidden field is empty", () => {
    expect(isHoneypotFilled({ companyWebsite: "" })).toBe(false);
    expect(isHoneypotFilled({})).toBe(false);
  });
});

describe("rateLimit", () => {
  it("allows the configured number of requests and then refuses", () => {
    const key = `test:${Math.random()}`;
    for (let attempt = 0; attempt < 6; attempt += 1) {
      expect(rateLimit(key)).toBe(true);
    }
    expect(rateLimit(key)).toBe(false);
  });
});

describe("isSameOrigin", () => {
  function request(headers: Record<string, string>) {
    return new Request("https://equilinks.org/api/enquiries", { method: "POST", headers });
  }

  it("accepts a same-origin browser request", () => {
    expect(
      isSameOrigin(request({ origin: "https://equilinks.org", "sec-fetch-site": "same-origin" }))
    ).toBe(true);
  });

  it("refuses a cross-site browser request", () => {
    expect(
      isSameOrigin(request({ origin: "https://evil.example", "sec-fetch-site": "cross-site" }))
    ).toBe(false);
  });

  it("refuses a cross-site request even when the origin header is forged to match", () => {
    expect(
      isSameOrigin(request({ origin: "https://equilinks.org", "sec-fetch-site": "cross-site" }))
    ).toBe(false);
  });

  it("refuses an origin on another host", () => {
    expect(isSameOrigin(request({ origin: "https://equilinks.org.evil.example" }))).toBe(false);
  });

  it("still accepts a non-browser client that sends neither header", () => {
    // The forms are JSON-only and carry no cookies, so this is not a CSRF path.
    expect(isSameOrigin(request({}))).toBe(true);
  });
});

describe("newReference", () => {
  it("carries the submitted form's prefix", () => {
    const reference = newReference("EQ");
    expect(reference.startsWith("EQ-")).toBe(true);
    expect(reference.length).toBeGreaterThan(3);
  });

  it("gives two requests created in the same millisecond different references", () => {
    expect(newReference("EQ")).not.toBe(newReference("EQ"));
  });
});
