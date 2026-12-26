"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { CheckCircle2, X } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { usePathname } from "next/navigation";
import { validateEnquiry, type FieldErrors } from "@/lib/validation";
import { site, telHref } from "@/content/site";
import {
  ErrorSummary,
  FieldError,
  RequiredLegend,
  TextField,
  TextareaField
} from "@/components/FormFields";

type Status = { kind: "idle" | "error" | "success"; message: string; reference?: string };

const FIELD_LABELS: Record<string, string> = {
  name: "Your name",
  email: "Email address",
  message: "Message",
  consent: "Permission to contact you"
};

/** Once the panel is closed it stays closed on this device — no repeat pop-ups. */
const DISMISSED_KEY = "equilinks:request-slide-dismissed";

/** Pages where the visitor is already in a conversion flow; do not interrupt. */
const SUPPRESSED_PREFIXES = ["/book", "/contact", "/privacy", "/terms", "/admin"];

/** Enough scrolling to show intent, and enough time to have read something. */
const TRIGGER_DEPTH = 0.45;
const MIN_DWELL_MS = 6000;
const COMPACT_VIEWPORT = "(max-width: 860px)";

/** A second page in the same session is intent enough for a shorter wait. */
const PAGE_VIEWS_KEY = "equilinks:pages-viewed";
const RETURNING_DWELL_MS = 5000;

function isCompactViewport(): boolean {
  return window.matchMedia(COMPACT_VIEWPORT).matches;
}

function readDismissed(): boolean {
  try {
    return window.localStorage.getItem(DISMISSED_KEY) === "1";
  } catch {
    return false;
  }
}

function rememberDismissed() {
  try {
    window.localStorage.setItem(DISMISSED_KEY, "1");
  } catch {
    /* private mode or blocked storage: the panel simply may return next visit */
  }
}

/** Records this page for the session and reports whether another was read first. */
function hasReadAnotherPage(pathname: string): boolean {
  try {
    const raw = window.sessionStorage.getItem(PAGE_VIEWS_KEY);
    const stored: unknown = raw ? JSON.parse(raw) : [];
    const paths = Array.isArray(stored)
      ? stored.filter((item): item is string => typeof item === "string")
      : [];
    const viewed = new Set<string>(paths);

    viewed.add(pathname);
    window.sessionStorage.setItem(PAGE_VIEWS_KEY, JSON.stringify(Array.from(viewed).slice(-20)));

    return viewed.size >= 2;
  } catch {
    return false;
  }
}

export function ServiceRequestSlide() {
  const [mounted, setMounted] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [open, setOpen] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle", message: "" });
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);
  const [formVersion, setFormVersion] = useState(0);
  const [secondPage, setSecondPage] = useState(false);

  const pathname = usePathname();
  const formRef = useRef<HTMLFormElement>(null);

  /** Closing is final: the flag is written before the panel animates away. */
  const close = useCallback(() => {
    rememberDismissed();
    setDismissed(true);
    setOpen(false);
  }, []);

  useEffect(() => {
    setDismissed(readDismissed());
    setMounted(true);
  }, []);

  // Counted per route, not per tab: the panel lives in the layout and survives
  // client-side navigation, so this runs again on every page change.
  useEffect(() => {
    if (!mounted || !pathname) return;
    setSecondPage(hasReadAnotherPage(pathname));
  }, [mounted, pathname]);

  // Open on intent, not on a stopwatch. A timer fired at five seconds, before
  // anyone had read a word — on a page about mental health that reads as a
  // sales pop-up. A first visit gets nothing until it has scrolled into the
  // page; a visitor who has already read another page in this session has shown
  // intent, and is offered the panel after a pause instead.
  useEffect(() => {
    if (!mounted || dismissed || open || isCompactViewport()) return;
    if (pathname && SUPPRESSED_PREFIXES.some((prefix) => pathname.startsWith(prefix))) return;

    if (secondPage) {
      const timer = window.setTimeout(() => {
        if (!isCompactViewport()) setOpen(true);
      }, RETURNING_DWELL_MS);
      return () => window.clearTimeout(timer);
    }

    const startedAt = Date.now();

    const onScroll = () => {
      if (isCompactViewport()) return;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) return;
      const depth = window.scrollY / scrollable;
      if (depth < TRIGGER_DEPTH) return;
      if (Date.now() - startedAt < MIN_DWELL_MS) return;
      setOpen(true);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [mounted, dismissed, open, pathname, secondPage]);

  useEffect(() => {
    if (!open) return;

    const media = window.matchMedia(COMPACT_VIEWPORT);
    const closeOnCompactViewport = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };

    media.addEventListener("change", closeOnCompactViewport);
    return () => media.removeEventListener("change", closeOnCompactViewport);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    setErrors({});
    setStatus({ kind: "idle", message: "" });
    setFormVersion((version) => version + 1);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    const focusTimer = window.setTimeout(() => {
      formRef.current?.querySelector<HTMLElement>("input, select, textarea")?.focus();
    }, 420);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.clearTimeout(focusTimer);
    };
  }, [open, close]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  useEffect(() => {
    if (status.kind !== "success") return;
    const timer = window.setTimeout(close, 4500);
    return () => window.clearTimeout(timer);
  }, [status.kind, close]);

  async function copyReference() {
    if (!status.reference) return;
    try {
      await navigator.clipboard.writeText(status.reference);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard can be blocked; the reference stays selectable */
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
      organisation: "",
      organisationSize: "",
      sector: "",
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
        message: "Thank you — we have your request and will reply during opening hours.",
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

  if (!mounted) return null;

  return (
    <>
      <div
        className={`sr-backdrop${open ? " is-open" : ""}`}
        onClick={close}
        aria-hidden={!open}
      />

      {/*
        The panel slides off-screen instead of unmounting, so without `inert`
        its fields stay in the tab order and the accessibility tree while it is
        closed. `inert` removes both without touching the animation.
      */}
      <aside
        className={`sr-panel${open ? " is-open" : ""}`}
        role="dialog"
        aria-modal={open ? true : undefined}
        aria-labelledby="sr-title"
        aria-hidden={!open}
        inert={!open}
      >
        <header className="sr-head">
          <Image
            src="/images/logo-wordmark.png"
            alt="Equilinks"
            className="sr-logo"
            width={150}
            height={55}
          />
          <button
            type="button"
            className="sr-close"
            onClick={close}
            aria-label="Close request form for good"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </header>

        <div className="sr-body">
          {status.kind === "success" ? (
            <div className="sr-success">
              <CheckCircle2 size={30} aria-hidden="true" />
              <h3 id="sr-title">Request received</h3>
              <p>{status.message}</p>
              {status.reference && (
                <div className="sr-reference">
                  <span className="reference">{status.reference}</span>
                  <button type="button" className="inline-button" onClick={copyReference}>
                    {copied ? "Reference copied" : "Copy reference"}
                  </button>
                </div>
              )}
              <p className="sr-footnote">
                The team will be in touch during opening hours. For urgent help, call 112 or go to the
                nearest emergency department.
              </p>
            </div>
          ) : (
            <form
              key={formVersion}
              ref={formRef}
              className="contact-form sr-form"
              onSubmit={submit}
              noValidate
            >
              <span className="eyebrow">Quick request</span>
              <h2 id="sr-title">How can we help?</h2>

              <div className="hp-field" aria-hidden="true">
                <label>
                  Company website
                  <input name="companyWebsite" type="text" tabIndex={-1} autoComplete="off" />
                </label>
              </div>

              <RequiredLegend />

              <ErrorSummary errors={errors} labels={FIELD_LABELS} anchorPrefix="sr-" />

              <TextField
                id="sr-name"
                name="name"
                label="Your name"
                required
                autoComplete="name"
                placeholder="Full name"
                error={errors.name}
              />

              <TextField
                id="sr-email"
                name="email"
                label="Email address"
                type="email"
                required
                autoComplete="email"
                inputMode="email"
                placeholder="you@example.com"
                error={errors.email}
              />

              <TextareaField
                id="sr-message"
                name="message"
                label="Message"
                rows={3}
                maxLength={600}
                required
                placeholder="A sentence or two — please keep it general, with no clinical details."
                error={errors.message}
              />

              <label className="consent">
                <input
                  id="sr-consent"
                  type="checkbox"
                  name="consent"
                  value="yes"
                  required
                  aria-invalid={errors.consent ? true : undefined}
                  aria-describedby={errors.consent ? "sr-consent-error" : undefined}
                />
                <span>
                  I agree that Equilinks may use these details to respond. I have read the{" "}
                  <Link href="/privacy">privacy notice</Link>.
                </span>
              </label>
              {errors.consent && <FieldError id="sr-consent-error">{errors.consent}</FieldError>}

              <div className="form-actions">
                <button
                  className="button button-primary"
                  type="submit"
                  aria-disabled={busy}
                  aria-busy={busy}
                >
                  {busy ? <span className="spinner" aria-hidden="true" /> : null}
                  {busy ? "Sending…" : "Send request"}
                </button>
                <p className="dialog-call">
                  Prefer to talk? <a href={telHref(site.phones[0])}>Call {site.phones[0]}</a>
                </p>
              </div>

              {status.kind === "error" && status.message && (
                <div role="status" aria-live="polite" className="form-status is-error">
                  <span>{status.message}</span>
                </div>
              )}
            </form>
          )}
        </div>
      </aside>
    </>
  );
}