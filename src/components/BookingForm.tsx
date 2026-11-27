"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { validateAppointment, type FieldErrors } from "@/lib/validation";
import { bookingServices } from "@/content/services";
import { site, telHref } from "@/content/site";

type Status = { kind: "idle" | "error" | "success"; message: string; reference?: string };

const FIELD_ORDER = ["fullName", "email", "phone", "service", "preferredDate", "consent"] as const;

const FIELD_LABELS: Record<string, string> = {
  fullName: "Full name",
  email: "Email address",
  phone: "Phone number",
  service: "Service",
  preferredDate: "Preferred date",
  consent: "Permission to contact you"
};

const DRAFT_KEY = "equilinks.appointment.draft";

// Date bounds are computed before first paint so the field is never unbounded.
const now = new Date();
const windowEnd = new Date(now);
windowEnd.setDate(windowEnd.getDate() + 90);
const MIN_DATE = now.toISOString().slice(0, 10);
const MAX_DATE = windowEnd.toISOString().slice(0, 10);

export function BookingForm({ defaultService }: { defaultService?: string } = {}) {
  const initialService =
    defaultService && (bookingServices as readonly string[]).includes(defaultService) ? defaultService : "";
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle", message: "" });
  const [busy, setBusy] = useState(false);
  const [restored, setRestored] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (status.kind !== "idle") statusRef.current?.focus();
  }, [status]);

  // Contact details only — never anything clinical — so a lost tab does not mean starting over.
  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem(DRAFT_KEY);
      if (!raw) return;
      const draft = JSON.parse(raw) as Partial<Record<"fullName" | "email" | "phone", string>>;
      const form = formRef.current;
      if (!form) return;

      let restoredAny = false;
      (["fullName", "email", "phone"] as const).forEach((name) => {
        const field = form.querySelector<HTMLInputElement>(`[name="${name}"]`);
        if (field && !field.value && draft[name]) {
          field.value = draft[name] as string;
          restoredAny = true;
        }
      });
      if (restoredAny) setRestored(true);
    } catch {
      /* storage can be unavailable; the form still works */
    }
  }, []);

  function saveDraft(form: HTMLFormElement) {
    try {
      const data = new FormData(form);
      window.sessionStorage.setItem(
        DRAFT_KEY,
        JSON.stringify({
          fullName: String(data.get("fullName") ?? ""),
          email: String(data.get("email") ?? ""),
          phone: String(data.get("phone") ?? "")
        })
      );
    } catch {
      /* ignore unavailable storage */
    }
  }

  function focusFirstError(nextErrors: FieldErrors) {
    const first = FIELD_ORDER.find((name) => nextErrors[name]);
    if (!first) return;
    formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  }

  async function copyReference() {
    if (!status.reference) return;
    try {
      await navigator.clipboard.writeText(status.reference);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard can be blocked; the reference is still selectable */
    }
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
      setStatus({ kind: "error", message: "" });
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
          setStatus({ kind: "error", message: result.error || "Please check the highlighted fields." });
        } else {
          throw new Error(result.error || "We could not send your request. Please try again or call the practice.");
        }
        return;
      }

      setStatus({
        kind: "success",
        message: "Your request has been received. The team will contact you to confirm availability.",
        reference: result.reference
      });
      form.reset();
      const serviceField = form.querySelector<HTMLSelectElement>('[name="service"]');
      if (serviceField) serviceField.value = initialService;
      try {
        window.sessionStorage.removeItem(DRAFT_KEY);
      } catch {
        /* ignore */
      }
      setRestored(false);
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
    <form
      ref={formRef}
      className="booking-form"
      onSubmit={submit}
      onChange={(event) => saveDraft(event.currentTarget)}
      noValidate
    >
      <div className="hp-field" aria-hidden="true">
        <label>
          Company website
          <input name="companyWebsite" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {restored && (
        <p className="field-hint" role="status">
          We restored the contact details you entered earlier. Please check they are still correct.
        </p>
      )}

      {status.kind === "error" && errorList.length > 0 && (
        <div className="error-summary" role="alert">
          <strong>Some details need attention</strong>
          <ul>
            {errorList.map(([field, message]) => (
              <li key={field}>
                <a href={`#${field}`}>
                  {FIELD_LABELS[field] ?? field}: {message}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="form-grid">
        <label>
          Full name
          <input
            id="fullName"
            name="fullName"
            required
            autoComplete="name"
            placeholder="Your name"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "fullName-error" : undefined}
          />
          {errors.fullName && <span className="field-error" id="fullName-error">{errors.fullName}</span>}
        </label>

        <label>
          Email address
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            inputMode="email"
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email && <span className="field-error" id="email-error">{errors.email}</span>}
        </label>

        <label>
          Phone number
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            inputMode="tel"
            placeholder="+233 24 444 4594"
            aria-describedby={errors.phone ? "phone-error" : "phone-hint"}
            aria-invalid={Boolean(errors.phone)}
          />
          <span className="field-hint" id="phone-hint">Include the country code, for example +233 24 444 4594.</span>
          {errors.phone && <span className="field-error" id="phone-error">{errors.phone}</span>}
        </label>

        <label>
          Service
          <select
            id="service"
            name="service"
            required
            defaultValue={initialService}
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? "service-error" : "service-hint"}
          >
            <option value="" disabled>Select a service</option>
            {bookingServices.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
          <span className="field-hint" id="service-hint">Not sure? Choose “Not sure yet” and the team will guide you.</span>
          {errors.service && <span className="field-error" id="service-error">{errors.service}</span>}
        </label>

        <label>
          Preferred appointment format
          <select id="format" name="format" defaultValue="In-person" aria-describedby="format-hint">
            <option>In-person</option>
            <option>Online</option>
            <option>Discuss with the team</option>
          </select>
          <span className="field-hint" id="format-hint">A preference only — the team confirms what is available.</span>
        </label>

        <label>
          Preferred date
          <input
            id="preferredDate"
            name="preferredDate"
            type="date"
            required
            min={MIN_DATE}
            max={MAX_DATE}
            aria-invalid={Boolean(errors.preferredDate)}
            aria-describedby={errors.preferredDate ? "preferredDate-error" : "preferredDate-hint"}
          />
          <span className="field-hint" id="preferredDate-hint">Dates are requests only; availability is confirmed by the practice.</span>
          {errors.preferredDate && <span className="field-error" id="preferredDate-error">{errors.preferredDate}</span>}
        </label>

        <label>
          Preferred time
          <select id="preferredTime" name="preferredTime" defaultValue="No preference" aria-describedby="preferredTime-hint">
            <option>No preference</option>
            <option>Morning (9 AM – 12 PM)</option>
            <option>Afternoon (12 PM – 5 PM)</option>
          </select>
          <span className="field-hint" id="preferredTime-hint">Also a preference, not a booking.</span>
        </label>

        <label>
          Best way to reach you
          <select id="contactMethod" name="contactMethod" defaultValue="Phone call">
            <option>Phone call</option>
            <option>WhatsApp</option>
            <option>Email</option>
          </select>
        </label>

        <label className="full-field">
          Anything else we should know?
          <textarea
            id="message"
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
          id="consent"
          type="checkbox"
          name="consent"
          value="yes"
          required
          aria-invalid={Boolean(errors.consent)}
          aria-describedby={errors.consent ? "consent-error" : undefined}
        />
        <span>
          I agree that Equilinks may use these details to respond to my request. I have read the{" "}
          <Link href="/privacy">privacy notice</Link>.
        </span>
      </label>
      {errors.consent && <span className="field-error" id="consent-error">{errors.consent}</span>}

      <div className="form-actions">
        <button className="button button-primary" type="submit" aria-disabled={busy} aria-busy={busy}>
          {busy ? <span className="spinner" aria-hidden="true" /> : null}
          {busy ? "Sending request…" : "Submit appointment request"}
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
          {status.reference && (
            <>
              <span className="reference">{status.reference}</span>
              <button type="button" className="inline-button" onClick={copyReference}>
                {copied ? "Reference copied" : "Copy reference"}
              </button>
            </>
          )}
        </span>
      </div>

      <small>
        Submitting a request does not confirm an appointment. If you need urgent help, call 112 or go to the nearest
        emergency department.
      </small>
    </form>
  );
}
