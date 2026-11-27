"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { validateAppointment, type FieldErrors } from "@/lib/validation";
import { bookingServices } from "@/content/services";

type Status = { kind: "idle" | "error" | "success"; message: string; reference?: string };

const FIELD_ORDER = ["fullName", "email", "phone", "service", "preferredDate", "consent"] as const;

export function BookingForm({ defaultService }: { defaultService?: string } = {}) {
  const initialService =
    defaultService && (bookingServices as readonly string[]).includes(defaultService) ? defaultService : "";
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle", message: "" });
  const [busy, setBusy] = useState(false);
  const [minDate, setMinDate] = useState("");
  const [maxDate, setMaxDate] = useState("");

  useEffect(() => {
    const today = new Date();
    const limit = new Date(today);
    limit.setDate(limit.getDate() + 90);
    setMinDate(today.toISOString().slice(0, 10));
    setMaxDate(limit.toISOString().slice(0, 10));
  }, []);

  useEffect(() => {
    if (status.kind !== "idle") statusRef.current?.focus();
  }, [status]);

  function focusFirstError(nextErrors: FieldErrors) {
    const first = FIELD_ORDER.find((name) => nextErrors[name]);
    if (!first) return;
    formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      fullName: String(data.get("fullName") ?? ""),
      email: String(data.get("email") ?? ""),
      phone: String(data.get("phone") ?? ""),
      service: String(data.get("service") ?? ""),
      format: String(data.get("format") ?? ""),
      preferredDate: String(data.get("preferredDate") ?? ""),
      preferredTime: String(data.get("preferredTime") ?? ""),
      contactMethod: String(data.get("contactMethod") ?? ""),
      message: String(data.get("message") ?? ""),
      consent: data.get("consent") ? "yes" : "",
      companyWebsite: String(data.get("companyWebsite") ?? "")
    };

    const check = validateAppointment(payload);
    if (!check.ok) {
      setErrors(check.errors);
      setStatus({ kind: "error", message: "Please check the highlighted fields." });
      focusFirstError(check.errors);
      return;
    }

    setBusy(true);
    setErrors({});
    setStatus({ kind: "idle", message: "" });

    try {
      const response = await fetch("/api/appointments", {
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
          focusFirstError(result.errors);
        }
        throw new Error(result.error || "We could not send your request. Please try again or call the practice.");
      }

      setStatus({
        kind: "success",
        message: "Your request has been received. The team will contact you to confirm availability.",
        reference: result.reference
      });
      form.reset();
    } catch (error) {
      setStatus({
        kind: "error",
        message:
          error instanceof Error ? error.message : "Something went wrong. Please try again or call the practice."
      });
    } finally {
      setBusy(false);
    }
  }

  const errorList = Object.entries(errors);

  return (
    <form ref={formRef} className="booking-form" onSubmit={submit} noValidate>
      <div className="hp-field" aria-hidden="true">
        <label>
          Company website
          <input name="companyWebsite" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {status.kind === "error" && errorList.length > 0 && (
        <div className="error-summary" role="alert">
          <strong>Some details need attention</strong>
          <ul>
            {errorList.map(([field, message]) => (
              <li key={field}>{message}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="form-grid">
        <label>
          Full name
          <input
            name="fullName"
            required
            autoComplete="name"
            placeholder="Your name"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "fullName-error" : undefined}
          />
          {errors.fullName && <span className="form-error" id="fullName-error">{errors.fullName}</span>}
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
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email && <span className="form-error" id="email-error">{errors.email}</span>}
        </label>

        <label>
          Phone number
          <input
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            inputMode="tel"
            placeholder="+233..."
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
          />
          {errors.phone && <span className="form-error" id="phone-error">{errors.phone}</span>}
        </label>

        <label>
          Service
          <select
            name="service"
            required
            defaultValue={initialService}
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? "service-error" : undefined}
          >
            <option value="" disabled>Select a service</option>
            {bookingServices.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
          {errors.service && <span className="form-error" id="service-error">{errors.service}</span>}
        </label>

        <label>
          Preferred appointment format
          <select name="format" defaultValue="In-person">
            <option>In-person</option>
            <option>Online</option>
            <option>Discuss with the team</option>
          </select>
        </label>

        <label>
          Preferred date
          <input
            name="preferredDate"
            type="date"
            required
            min={minDate || undefined}
            max={maxDate || undefined}
            aria-invalid={Boolean(errors.preferredDate)}
            aria-describedby={errors.preferredDate ? "preferredDate-error" : "preferredDate-hint"}
          />
          <span className="field-hint" id="preferredDate-hint">Dates are requests only; availability is confirmed by the practice.</span>
          {errors.preferredDate && <span className="form-error" id="preferredDate-error">{errors.preferredDate}</span>}
        </label>

        <label>
          Preferred time
          <select name="preferredTime" defaultValue="No preference">
            <option>No preference</option>
            <option>Morning (9 AM – 12 PM)</option>
            <option>Afternoon (12 PM – 5 PM)</option>
          </select>
        </label>

        <label>
          Best way to reach you
          <select name="contactMethod" defaultValue="Phone call">
            <option>Phone call</option>
            <option>WhatsApp</option>
            <option>Email</option>
          </select>
        </label>

        <label className="full-field">
          Anything else we should know?
          <textarea
            name="message"
            rows={3}
            maxLength={1000}
            placeholder="Optional. Please do not include sensitive clinical information."
            aria-describedby="message-hint"
          />
          <span className="field-hint" id="message-hint">
            Please share only what is needed to arrange an appointment. Do not include diagnoses, trauma histories or
            other sensitive clinical details.
          </span>
        </label>
      </div>

      <label className="consent">
        <input
          type="checkbox"
          name="consent"
          value="yes"
          required
          aria-invalid={Boolean(errors.consent)}
          aria-describedby={errors.consent ? "consent-error" : undefined}
        />
        <span>
          I agree that Equilinks may use these details to respond to my appointment request. I have read the{" "}
          <Link href="/privacy">privacy information</Link>.
        </span>
      </label>
      {errors.consent && <span className="form-error" id="consent-error">{errors.consent}</span>}

      <button className="button button-primary" disabled={busy} aria-busy={busy}>
        {busy ? "Sending request…" : "Submit appointment request"}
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
        {status.reference && (
          <span className="field-hint"> Your reference: {status.reference}</span>
        )}
      </div>

      <small>
        Submitting a request does not confirm an appointment. If you need urgent help, call 112 or go to the nearest
        emergency department.
      </small>
    </form>
  );
}
