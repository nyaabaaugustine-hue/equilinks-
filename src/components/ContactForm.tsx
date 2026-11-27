"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { validateEnquiry, type FieldErrors } from "@/lib/validation";
import { site, telHref } from "@/content/site";

type Status = { kind: "idle" | "error" | "success"; message: string; reference?: string };

type ContactFormProps = {
  defaultInterest?: string;
  showOrganisationFields?: boolean;
  onAppointmentRequest?: () => void;
};

const FIELD_LABELS: Record<string, string> = {
  name: "Your name",
  email: "Email address",
  interest: "Enquiry topic",
  organisation: "Organisation name",
  organisationSize: "Organisation size",
  sector: "Sector",
  message: "Message",
  consent: "Permission to contact you"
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
      setStatus({ kind: "error", message: "" });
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
        if (result.errors) {
          setErrors(result.errors);
          setStatus({ kind: "error", message: result.error || "Please check the highlighted fields." });
        } else {
          throw new Error(result.error || "We could not send your message. Please call the practice instead.");
        }
        return;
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

  const errorList = Object.entries(errors);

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

      {status.kind === "error" && errorList.length > 0 && (
        <div className="error-summary" role="alert">
          <strong>Some details need attention</strong>
          <ul>
            {errorList.map(([field, message]) => (
              <li key={field}>
                <a href={`#contact-${field}`}>
                  {FIELD_LABELS[field] ?? field}: {message}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {showOrganisationFields && (
        <fieldset className="org-fields">
          <legend>About your organisation</legend>
          <p className="corporate-form-intro">
            Aggregate information only — please do not include individual employee details.
          </p>

          <label>
            Organisation name
            <input
              id="contact-organisation"
              name="organisation"
              autoComplete="organization"
              placeholder="Organisation name"
              maxLength={120}
            />
          </label>

          <label>
            Organisation size
            <select id="contact-organisationSize" name="organisationSize" defaultValue="">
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
            <input
              id="contact-sector"
              name="sector"
              placeholder="e.g. banking, education, health"
              maxLength={80}
            />
          </label>
        </fieldset>
      )}

      <label>
        Your name
        <input
          id="contact-name"
          name="name"
          required
          autoComplete="name"
          placeholder="Full name"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "contact-name-error" : undefined}
        />
        {errors.name && <span className="field-error" id="contact-name-error">{errors.name}</span>}
      </label>

      <label>
        Email address
        <input
          id="contact-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          inputMode="email"
          placeholder="you@example.com"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "contact-email-error" : undefined}
        />
        {errors.email && <span className="field-error" id="contact-email-error">{errors.email}</span>}
      </label>

      <label>
        What is your enquiry about?
        <select id="contact-interest" name="interest" defaultValue={initialInterest}>
          {interests.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </label>

      <label>
        Message
        <textarea
          id="contact-message"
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
        {errors.message && <span className="field-error" id="contact-message-error">{errors.message}</span>}
      </label>

      <label className="consent">
        <input
          id="contact-consent"
          type="checkbox"
          name="consent"
          value="yes"
          required
          aria-invalid={Boolean(errors.consent)}
          aria-describedby={errors.consent ? "contact-consent-error" : undefined}
        />
        <span>
          I agree that Equilinks may use these details to respond. I have read the{" "}
          <Link href="/privacy">privacy notice</Link>.
        </span>
      </label>
      {errors.consent && <span className="field-error" id="contact-consent-error">{errors.consent}</span>}

      <div className="form-actions">
        <button className="button button-primary" type="submit" aria-disabled={busy} aria-busy={busy}>
          {busy ? <span className="spinner" aria-hidden="true" /> : null}
          {busy ? "Sending…" : "Send message"}
        </button>
        <p className="dialog-call">
          Prefer to talk? <a href={telHref(site.phones[0])}>Call {site.phones[0]}</a> during opening hours.
        </p>
      </div>

      <div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        aria-live="polite"
        className={`form-status ${status.kind === "success" ? "is-success" : status.kind === "error" ? "is-error" : ""}`}
        hidden={!status.message}
      >
        {status.kind === "success" && <CheckCircle2 size={18} aria-hidden="true" />}
        <span>
          {status.message}
          {status.reference && <span className="reference">{status.reference}</span>}
        </span>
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
