"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { validateEnquiry, type FieldErrors } from "@/lib/validation";

type Status = { kind: "idle" | "error" | "success"; message: string; reference?: string };

type ContactFormProps = {
  defaultInterest?: string;
  showOrganisationFields?: boolean;
  onAppointmentRequest?: () => void;
};

const interests = [
  "General enquiry",
  "Individual counselling",
  "Family or couples support",
  "Child or adolescent services",
  "Psychological assessment",
  "Group support",
  "Corporate EAP"
];

export function ContactForm({
  defaultInterest,
  showOrganisationFields = false,
  onAppointmentRequest
}: ContactFormProps = {}) {
  const initialInterest = defaultInterest && interests.includes(defaultInterest) ? defaultInterest : "General enquiry";
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle", message: "" });
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (status.kind !== "idle") statusRef.current?.focus();
  }, [status]);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      interest: String(data.get("interest") ?? ""),
      organisation: String(data.get("organisation") ?? ""),
      organisationSize: String(data.get("organisationSize") ?? ""),
      sector: String(data.get("sector") ?? ""),
      message: String(data.get("message") ?? ""),
      consent: data.get("consent") ? "yes" : "",
      companyWebsite: String(data.get("companyWebsite") ?? "")
    };

    const check = validateEnquiry(payload);
    if (!check.ok) {
      setErrors(check.errors);
      setStatus({ kind: "error", message: "Please check the highlighted fields." });
      const first = Object.keys(check.errors)[0];
      if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setBusy(true);
    setErrors({});
    setStatus({ kind: "idle", message: "" });

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const result = (await response.json().catch(() => ({}))) as {
        error?: string;
        errors?: FieldErrors;
        reference?: string;
      };

      if (!response.ok) {
        if (result.errors) setErrors(result.errors);
        throw new Error(result.error || "We could not send your message. Please call the practice instead.");
      }

      setStatus({
        kind: "success",
        message: "Thank you — your enquiry has been received. The team will be in touch during opening hours.",
        reference: result.reference
      });
      form.reset();
    } catch (error) {
      setStatus({
        kind: "error",
        message: error instanceof Error ? error.message : "Something went wrong. Please try again."
      });
    } finally {
      setBusy(false);
    }
  }

  return (
    <form ref={formRef} className="contact-form" onSubmit={submit} noValidate>
      <div className="hp-field" aria-hidden="true">
        <label>
          Company website
          <input name="companyWebsite" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <span className="eyebrow">Send a message</span>
      <h2>How can we help?</h2>

      <label>
        Your name
        <input
          name="name"
          required
          autoComplete="name"
          placeholder="Full name"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "contact-name-error" : undefined}
        />
        {errors.name && <span className="form-error" id="contact-name-error">{errors.name}</span>}
      </label>

      <label>
        Email address
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          inputMode="email"
          placeholder="you@example.com"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "contact-email-error" : undefined}
        />
        {errors.email && <span className="form-error" id="contact-email-error">{errors.email}</span>}
      </label>

      <label>
        What is your enquiry about?
        <select name="interest" defaultValue={initialInterest}>
          {interests.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </label>

      {showOrganisationFields && (
        <>
          <p className="corporate-form-intro">
            Corporate enquiries: add a little about your organisation so the team can respond usefully. Aggregate
            information only — please do not include individual employee details.
          </p>

          <label>
            Organisation name
            <input name="organisation" autoComplete="organization" placeholder="Organisation name" maxLength={120} />
          </label>

          <label>
            Organisation size
            <select name="organisationSize" defaultValue="">
              <option value="" disabled>Select a size</option>
              <option>1–20 people</option>
              <option>21–50 people</option>
              <option>51–200 people</option>
              <option>201–500 people</option>
              <option>More than 500 people</option>
            </select>
          </label>

          <label>
            Sector
            <input name="sector" placeholder="e.g. banking, education, health" maxLength={80} />
          </label>
        </>
      )}

      <label>
        Message
        <textarea
          name="message"
          rows={4}
          required
          maxLength={1000}
          placeholder="Please keep this general and do not include sensitive clinical information."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : "contact-message-hint"}
        />
        <span className="field-hint" id="contact-message-hint">
          General questions only — please do not send clinical details through this form.
        </span>
        {errors.message && <span className="form-error" id="contact-message-error">{errors.message}</span>}
      </label>

      <label className="consent">
        <input
          type="checkbox"
          name="consent"
          value="yes"
          required
          aria-invalid={Boolean(errors.consent)}
          aria-describedby={errors.consent ? "contact-consent-error" : undefined}
        />
        <span>
          I agree that Equilinks may use these details to respond. I have read the{" "}
          <Link href="/privacy">privacy information</Link>.
        </span>
      </label>
      {errors.consent && <span className="form-error" id="contact-consent-error">{errors.consent}</span>}

      <button className="button button-primary" type="submit" disabled={busy} aria-busy={busy}>
        {busy ? "Sending…" : "Send message"}
      </button>

      <div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        aria-live={status.kind === "error" ? "assertive" : "polite"}
        className={`form-status ${status.kind === "success" ? "is-success" : status.kind === "error" ? "is-error" : ""}`}
        hidden={status.kind === "idle"}
      >
        {status.message}
        {status.reference && <span className="field-hint"> Your reference: {status.reference}</span>}
      </div>

      <small>
        For an appointment, use the{" "}
        {onAppointmentRequest ? (
          <button type="button" className="inline-button" onClick={onAppointmentRequest}>
            appointment request form
          </button>
        ) : (
          <Link href="/book">appointment request form</Link>
        )}
        . If you need urgent help, call 112 or go to the nearest emergency department.
      </small>
    </form>
  );
}
