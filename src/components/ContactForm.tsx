"use client";

import { Link } from "@/i18n/navigation";
import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { CheckCircle2 } from "lucide-react";
import { validateEnquiry, type FieldErrors } from "@/lib/validation";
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

const DRAFT_KEY = "equilinks.enquiry.draft";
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

const organisationSizes = [
  "1–20 people",
  "21–50 people",
  "51–200 people",
  "201–500 people",
  "More than 500 people"
];

export function ContactForm({
  defaultInterest,
  showOrganisationFields = false,
  onAppointmentRequest
}: ContactFormProps = {}) {
  const t = useTranslations("Forms");
  const fieldLabels: Record<string, string> = {
    name: t("yourName"),
    email: t("emailAddress"),
    interest: t("subject"),
    organisation: t("organisation"),
    organisationSize: t("organisationSize"),
    sector: t("sector"),
    message: t("message"),
    consent: t("permission")
  };
  const interestOptions = [
    { value: interests[0], label: t("generalEnquiryOption") },
    { value: interests[1], label: t("individualOption") },
    { value: interests[2], label: t("familyOption") },
    { value: interests[3], label: t("childOption") },
    { value: interests[4], label: t("assessmentOption") },
    { value: interests[5], label: t("groupOption") },
    { value: interests[6], label: t("corporateOption") }
  ] as const;
  const sizes = [
    { value: organisationSizes[0], label: t("sizeOneToTwenty") },
    { value: organisationSizes[1], label: t("sizeTwentyOneToFifty") },
    { value: organisationSizes[2], label: t("sizeFiftyOneToTwoHundred") },
    { value: organisationSizes[3], label: t("sizeTwoHundredOneToFiveHundred") },
    { value: organisationSizes[4], label: t("sizeOverFiveHundred") }
  ] as const;
  const localizeErrors = (fieldErrors: FieldErrors): FieldErrors => {
    const errorMessages: Record<string, string> = {
      name: t("enterName"),
      email: t("invalidEmail"),
      message: t("addMessage"),
      consent: t("confirmEnquiryContact")
    };
    return Object.fromEntries(
      Object.entries(fieldErrors).map(([field, message]) => [field, errorMessages[field] ?? message])
    );
  };
  const initialInterest = defaultInterest && interests.includes(defaultInterest) ? defaultInterest : "General enquiry";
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

  // Contact details only — the message itself is never stored — so a lost tab is not a total restart.
  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem(DRAFT_KEY);
      if (!raw) return;
      const draft = JSON.parse(raw) as Partial<Record<"name" | "email" | "organisation" | "sector", string>>;
      const form = formRef.current;
      if (!form) return;

      let restoredAny = false;
      (["name", "email", "organisation", "sector"] as const).forEach((name) => {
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
          name: String(data.get("name") ?? ""),
          email: String(data.get("email") ?? ""),
          organisation: String(data.get("organisation") ?? ""),
          sector: String(data.get("sector") ?? "")
        })
      );
    } catch {
      /* ignore unavailable storage */
    }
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
      setErrors(localizeErrors(check.errors));
      setStatus({ kind: "error", message: "" });
      const first = Object.keys(check.errors)[0];
      if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setBusy(true);
    setErrors({});
    setStatus({ kind: "idle", message: "" });

    // A stalled connection must not leave the button saying "Sending…" forever.
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), SUBMISSION_TIMEOUT_MS);

    try {
      const response = await fetch("/api/enquiries", {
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
          setStatus({ kind: "error", message: result.error || t("checkHighlighted") });
        } else {
          throw new Error(result.error || t("sendEnquiryError"));
        }
        return;
      }

      setStatus({
        kind: "success",
        message: t("enquiryReceived"),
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
      className="contact-form"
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

      <span className="eyebrow">{t("sendMessage")}</span>
      <h2>{t("howCanWeHelp")}</h2>

      {restored && (
        <p className="field-hint" role="status">
          {t("restoredDraft")}
        </p>
      )}

      <RequiredLegend />

      <ErrorSummary errors={errors} labels={fieldLabels} anchorPrefix="contact-" />

      {showOrganisationFields && (
        <fieldset className="org-fields">
          <legend>{t("aboutOrganisation")}</legend>
          <p className="corporate-form-intro">{t("organisationIntro")}</p>

          <TextField
            id="contact-organisation"
            name="organisation"
            label={t("organisation")}
            autoComplete="organization"
            placeholder={t("organisation")}
            maxLength={120}
          />

          <SelectField
            id="contact-organisationSize"
            name="organisationSize"
            label={t("organisationSize")}
            placeholder={t("selectSize")}
            options={sizes}
          />

          <TextField
            id="contact-sector"
            name="sector"
            label={t("sector")}
            placeholder={t("sectorPlaceholder")}
            maxLength={80}
          />
        </fieldset>
      )}

      <TextField
        id="contact-name"
        name="name"
        label={t("yourName")}
        required
        autoComplete="name"
        placeholder={t("fullNamePlaceholder")}
        error={errors.name}
      />

      <TextField
        id="contact-email"
        name="email"
        label={t("emailAddress")}
        type="email"
        required
        autoComplete="email"
        inputMode="email"
        placeholder={t("emailPlaceholder")}
        error={errors.email}
      />

      <SelectField
        id="contact-interest"
        name="interest"
        label={t("enquiryAbout")}
        options={interestOptions}
        defaultValue={initialInterest}
      />

      <TextareaField
        id="contact-message"
        name="message"
        label={t("message")}
        rows={4}
        maxLength={1000}
        required
        showCount
        placeholder={t("keepGeneralPlaceholder")}
        hint={t("generalQuestionsHint")}
        error={errors.message}
      />

      <label className="consent">
        <input
          id="contact-consent"
          type="checkbox"
          name="consent"
          value="yes"
          required
          aria-invalid={errors.consent ? true : undefined}
          aria-describedby={errors.consent ? "contact-consent-error" : undefined}
        />
        <span>
          {t("consentEnquiry")}{" "}
          <Link href="/privacy">{t("privacyNotice")}</Link>.
        </span>
      </label>
      {errors.consent && <FieldError id="contact-consent-error">{errors.consent}</FieldError>}

      <div className="form-actions">
        <button className="button button-primary" type="submit" aria-disabled={busy} aria-busy={busy}>
          {busy ? <span className="spinner" aria-hidden="true" /> : null}
          {busy ? t("sending") : t("sendMessage")}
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
        {t("enquiryDisclaimerStart")}{" "}
        {onAppointmentRequest ? (
          <button type="button" className="inline-button" onClick={onAppointmentRequest}>
            {t("appointmentForm")}
          </button>
        ) : (
          <Link href="/book">appointment request form</Link>
        )}
        . {t("urgentHelp")}
      </small>
    </form>
  );
}
