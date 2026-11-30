import { site } from "@/content/site";

/**
 * The numbers and disclaimer come from one place (site.crisis). `context` only adds
 * a service-specific lead sentence; it never replaces the verified emergency line.
 */
export function CrisisNotice({
  className = "",
  context
}: {
  className?: string;
  context?: string;
}) {
  return (
    <aside className={`crisis-notice ${className}`.trim()} aria-label="Urgent help">
      <div>
        <strong>{site.crisis.heading}</strong>
        {context && <p className="crisis-context">{context}</p>}
        <p>
          {site.crisis.line}{" "}
          <a href="tel:112">Call 112</a>
        </p>
        <p>{site.crisis.note}</p>
      </div>
    </aside>
  );
}
