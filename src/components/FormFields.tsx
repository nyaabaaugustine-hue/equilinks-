"use client";

"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import type { FieldErrors } from "@/lib/validation";

const cx = (...values: Array<string | false | undefined>) => values.filter(Boolean).join(" ");

const TEXTAREA_MAX_HEIGHT = 240;

function autoSize(node: HTMLTextAreaElement) {
  node.style.height = "auto";
  node.style.height = `${Math.min(node.scrollHeight, TEXTAREA_MAX_HEIGHT)}px`;
  node.style.overflowY = node.scrollHeight > TEXTAREA_MAX_HEIGHT ? "auto" : "hidden";
}

type FieldBase = {
  id: string;
  name: string;
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  full?: boolean;
  className?: string;
  min?: string;
  max?: string;
};

/** Ids joined for `aria-describedby`, so a field can carry both a hint and an error. */
function describedBy(id: string, hint?: string, error?: string): string | undefined {
  const ids = [hint ? `${id}-hint` : "", error ? `${id}-error` : ""].filter(Boolean);
  return ids.length > 0 ? ids.join(" ") : undefined;
}

function FieldShell({
  id,
  label,
  hint,
  error,
  required,
  full,
  className,
  children
}: FieldBase & { children: ReactNode }) {
  return (
    <label className={cx("field", full && "full-field", className)} htmlFor={id}>
      <span className="field-label">
        {label}
        {required ? (
          <span className="req-mark" aria-hidden="true">
            *
          </span>
        ) : null}
      </span>
      {children}
      {hint ? (
        <span className="field-hint" id={`${id}-hint`}>
          {hint}
        </span>
      ) : null}
      {error ? (
        <span className="field-error" id={`${id}-error`}>
          {error}
        </span>
      ) : null}
    </label>
  );
}

export function TextField({
  id,
  name,
  label,
  hint,
  error,
  required,
  full,
  className,
  min,
  max,
  type = "text",
  autoComplete,
  inputMode,
  placeholder,
  maxLength,
  defaultValue
}: FieldBase & {
  type?: "text" | "email" | "tel" | "date" | "number";
  autoComplete?: string;
  inputMode?: "text" | "email" | "tel" | "numeric";
  placeholder?: string;
  maxLength?: number;
  defaultValue?: string;
}) {
  return (
    <FieldShell
      id={id}
      name={name}
      label={label}
      hint={hint}
      error={error}
      required={required}
      full={full}
      className={className}
    >
      <input
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        inputMode={inputMode}
        placeholder={placeholder}
        maxLength={maxLength}
        defaultValue={defaultValue}
        min={min}
        max={max}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
      />
    </FieldShell>
  );
}

type SelectOption = string | { value: string; label: string };

export function SelectField({
  id,
  name,
  label,
  hint,
  error,
  required,
  full,
  className,
  options,
  placeholder,
  defaultValue
}: FieldBase & {
  options: readonly SelectOption[];
  placeholder?: string;
  defaultValue?: string;
}) {
  return (
    <FieldShell
      id={id}
      name={name}
      label={label}
      hint={hint}
      error={error}
      required={required}
      full={full}
      className={className}
    >
      <select
        id={id}
        name={name}
        defaultValue={defaultValue}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
      >
        {placeholder ? (
          <option value="" disabled>
            {placeholder}
          </option>
        ) : null}
        {options.map((option) =>
          typeof option === "string" ? (
            <option key={option}>{option}</option>
          ) : (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          )
        )}
      </select>
    </FieldShell>
  );
}

export function TextareaField({
  id,
  name,
  label,
  hint,
  error,
  required,
  full,
  className,
  rows = 4,
  maxLength = 1000,
  placeholder,
  showCount = false
}: FieldBase & {
  rows?: number;
  maxLength?: number;
  placeholder?: string;
  showCount?: boolean;
}) {
  const ref = useRef<HTMLTextAreaElement>(null);
  const [count, setCount] = useState(0);

  // Grows with what was typed, and still behaves after a restored draft or a resize.
  useEffect(() => {
    if (ref.current) autoSize(ref.current);
  }, []);

  return (
    <FieldShell
      id={id}
      name={name}
      label={label}
      hint={hint}
      error={error}
      required={required}
      full={full}
      className={className}
    >
      <textarea
        ref={ref}
        id={id}
        name={name}
        rows={rows}
        maxLength={maxLength}
        placeholder={placeholder}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        onInput={(event) => {
          autoSize(event.currentTarget);
          setCount(event.currentTarget.value.length);
        }}
      />
      {showCount ? (
        <span className="field-count" aria-hidden="true">
          {count} / {maxLength}
        </span>
      ) : null}
    </FieldShell>
  );
}

export function FieldError({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <span className="field-error" id={id}>
      {children}
    </span>
  );
}

export function RequiredLegend({ className }: { className?: string }) {
  const t = useTranslations("Forms");
  return (
    <p className={cx("required-legend", className)}>
      <span className="req-mark" aria-hidden="true">
        *
      </span>{" "}
      {t("requiredField")}
    </p>
  );
}

export function ErrorSummary({
  errors,
  labels,
  anchorPrefix = ""
}: {
  errors: FieldErrors;
  labels: Record<string, string>;
  anchorPrefix?: string;
}) {
  const t = useTranslations("Forms");
  const entries = Object.entries(errors);
  if (entries.length === 0) return null;

  return (
    <div className="error-summary" role="alert">
      <strong>{t("errorHeading")}</strong>
      <ul>
        {entries.map(([field, message]) => (
          <li key={field}>
            <a href={`#${anchorPrefix}${field}`}>
              {labels[field] ?? field}: {message}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
