"use client";

import { Link } from "@/i18n/navigation";
import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { CheckCircle2 } from "lucide-react";
import { validateAppointment, type FieldErrors } from "@/lib/validation";
import { bookingServices } from "@/content/services";
import { site, telHref } from "@/content/site";
import {
  ErrorSummary,
  FieldError,
  RequiredLegend,
  SelectField,
  TextField,
  TextareaField
} from "@/components/FormFields";

type Status = { kind: "idle" | "error" | "success"; message: string; reference?: string };

const FIELD_ORDER = ["fullName", "email", "phone", "service", "preferredDate", "consent"] as const;

const DRAFT_KEY = "equilinks.appointment.draft";
const SUBMISSION_TIMEOUT_MS = 15_000;

/** Stable across retries of one submission so the server can spot the duplicate. */
function newSubmissionKey(): string {
  try {
    if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") return crypto.randomUUID();
  } catch {
    /* older or insecure contexts do not expose randomUUID */
  }
  return `k-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

// Date bounds are computed before first paint so the field is never unbounded.
const now = new Date();
const windowEnd = new Date(now);
windowEnd.setDate(windowEnd.getDate() + 90);
const MIN_DATE = now.toISOString().slice(0, 10);
const MAX_DATE = windowEnd.toISOString().slice(0, 10);

export function BookingForm({ defaultService }: { defaultService?: string } = {}) {
  const t = useTranslations("Forms");
  const fieldLabels: Record<string, string> = {
    fullName: t("fullName"),
    email: t("emailAddress"),
    phone: t("phoneNumber"),
    service: t("service"),
    preferredDate: t("preferredDate"),
    consent: t("permission")
  };
  const serviceOptions = [
    { value: "Individual counselling", label: t("bookingIndividual") },
    { value: "Couples or family support", label: t("bookingFamily") },
    { value: "Child or adolescent services", label: t("bookingChild") },
    { value: "Psychological assessment", label: t("bookingAssessment") },
    { value: "Group support", label: t("bookingGroup") },
    { value: "Corporate or institutional enquiry", label: t("bookingCorporate") },
    { value: "Not sure yet", label: t("notSure") }
  ] as const;
  const formatOptions = [
    { value: "In-person", label: t("inPerson") },
    { value: "Online", label: t("online") },
    { value: "Discuss with the team", label: t("discussWithTeam") }
  ] as const;
  const timeOptions = [
    { value: "No preference", label: t("noPreference") },
    { value: "Morning (9 AM – 12 PM)", label: t("morning") },
    { value: "Afternoon (12 PM – 5 PM)", label: t("afternoon") }
  ] as const;
  const contactOptions = [
    { value: "Phone call", label: t("phoneCall") },
    { value: "WhatsApp", label: t("whatsapp") },
    { value: "Email", label: t("email") }
  ] as const;
  const localizeErrors = (fieldErrors: FieldErrors): FieldErrors =>
    Object.fromEntries(
      Object.entries(fieldErrors).map(([field, message]) => {
        const errorMessages: Record<string, string> = {
          fullName: t("enterName"),
          email: t("invalidEmail"),
          phone: t("invalidPhone"),
          service: t("chooseService"),
          preferredDate: t("chooseDate", { days: 90 }),
          consent: t("confirmContact")
        };
        return [field, errorMessages[field] ?? message];
      })
    );
  const initialService =
    defaultService && (bookingServices as readonly string[]).includes(defaultService) ? defaultService : "";
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const submissionKey = useRef<string>(newSubmissionKey());
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle", message: "" });
  const [busy, setBusy] = useState(false);
  const [restored, setRestored] = useState(false);
  const [copied, setCopied] = useState(false);
  const [formVersion, setFormVersion] = useState(0);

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
      setErrors(localizeErrors(check.errors));
      setStatus({ kind: "error", message: "" });
      focusFirstError(check.errors);
      return;
    }

    setBusy(true);
    setErrors({});
    setStatus({ kind: "idle", message: "" });

    // A stalled connection must not leave the button saying "Sending…" forever.
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), SUBMISSION_TIMEOUT_MS);

    try {
      const response = await fetch("/api/appointments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Idempotency-Key": submissionKey.current
        },
        body: JSON.stringify(payload),
        signal: controller.signal
      });
      const result = (await response.json().catch(() => ({}))) as {
        error?: string;
        errors?: FieldErrors;
        reference?: string;
      };

      if (!response.ok) {
        if (result.errors) {
          setErrors(localizeErrors(result.errors));
          focusFirstError(result.errors);
          setStatus({ kind: "error", message: result.error || t("checkHighlighted") });
        } else {
          throw new Error(result.error || t("sendAppointmentError"));
        }
        return;
      }

      setStatus({
        kind: "success",
        message: t("requestReceived"),
        reference: result.reference
      });
      submissionKey.current = newSubmissionKey();
      form.reset();
      try {
        window.sessionStorage.removeItem(DRAFT_KEY);
      } catch {
        /* ignore */
      }
      setRestored(false);
      // Remounting clears counters and textarea heights along with the values.
      setFormVersion((version) => version + 1);
    } catch (error) {
      const timedOut = error instanceof DOMException && error.name === "AbortError";
      setStatus({
        kind: "error",
        message: timedOut
          ? t("requestTimeout", { phone: site.phones[0] })
          : error instanceof Error
            ? error.message
            : t("genericError")
      });
    } finally {
      window.clearTimeout(timeout);
      setBusy(false);
    }
  }

  return (
    <form
      key={formVersion}
      ref={formRef}
      className="booking-form"
      onSubmit={submit}
      onChange={(event) => saveDraft(event.currentTarget)}
      noValidate
    >
      <div className="hp-field" aria-hidden="true">
        <label>
          {t("companyWebsite")}
          <input name="companyWebsite" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {restored && (
        <p className="field-hint" role="status">
          {t("restoredDraft")}
        </p>
      )}

      <RequiredLegend />

      <ErrorSummary errors={errors} labels={fieldLabels} />

      <div className="form-grid">
        <TextField
          id="fullName"
          name="fullName"
          label={t("fullName")}
          required
          autoComplete="name"
          placeholder={t("yourNamePlaceholder")}
          error={errors.fullName}
        />

        <TextField
          id="email"
          name="email"
          label={t("emailAddress")}
          type="email"
          required
          autoComplete="email"
          inputMode="email"
          placeholder={t("emailPlaceholder")}
          error={errors.email}
        />

        <TextField
          id="phone"
          name="phone"
          label={t("phoneNumber")}
          type="tel"
          required
          autoComplete="tel"
          inputMode="tel"
          placeholder={t("phonePlaceholder")}
          hint={t("phoneHint")}
          error={errors.phone}
        />

        <SelectField
          id="service"
          name="service"
          label={t("service")}
          required
          placeholder={t("selectService")}
          options={serviceOptions}
          defaultValue={initialService}
          hint={t("serviceHint")}
          error={errors.service}
        />

        <SelectField
          id="format"
          name="format"
          label={t("preferredFormat")}
          options={formatOptions}
          defaultValue="In-person"
          hint={t("formatHint")}
        />

        <TextField
          id="preferredDate"
          name="preferredDate"
          label={t("preferredDate")}
          type="date"
          required
          min={MIN_DATE}
          max={MAX_DATE}
          hint={t("dateHint")}
          error={errors.preferredDate}
        />

        <SelectField
          id="preferredTime"
          name="preferredTime"
          label={t("preferredTime")}
          options={timeOptions}
          defaultValue="No preference"
          hint={t("timeHint")}
        />

        <SelectField
          id="contactMethod"
          name="contactMethod"
          label={t("contactPreference")}
          options={contactOptions}
          defaultValue="Phone call"
        />

        <TextareaField
          id="message"
          name="message"
          label={t("anythingElse")}
          full
          rows={3}
          maxLength={1000}
          showCount
          placeholder={t("optionalSensitive")}
          hint={t("appointmentMessageHint")}
        />
      </div>

      <label className="consent">
        <input
          id="consent"
          type="checkbox"
          name="consent"
          value="yes"
          required
          aria-invalid={errors.consent ? true : undefined}
          aria-describedby={errors.consent ? "consent-error" : undefined}
        />
        <span>
          {t("consentAppointment")}{" "}
          <Link href="/privacy">{t("privacyNotice")}</Link>.
        </span>
      </label>
      {errors.consent && <FieldError id="consent-error">{errors.consent}</FieldError>}

      <div className="form-actions">
        <button className="button button-primary" type="submit" aria-disabled={busy} aria-busy={busy}>
          {busy ? <span className="spinner" aria-hidden="true" /> : null}
          {busy ? t("sendingRequest") : t("submitAppointment")}
        </button>
        <p className="dialog-call">
          {t("preferToTalk")} <a href={telHref(site.phones[0])}>{t("callNumber", { phone: site.phones[0] })}</a> {t("openingHoursShort")}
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
                {copied ? t("referenceCopied") : t("copyReference")}
              </button>
            </>
          )}
        </span>
      </div>

      <small>
        {t("requestDisclaimer")}
      </small>
    </form>
  );
}
