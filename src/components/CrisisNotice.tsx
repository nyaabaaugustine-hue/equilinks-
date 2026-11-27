import { site } from "@/content/site";

export function CrisisNotice({ className = "" }: { className?: string }) {
  return (
    <aside className={`crisis-notice ${className}`.trim()} aria-label="Urgent help">
      <div>
        <strong>{site.crisis.heading}</strong>
        <p>
          {site.crisis.line}{" "}
          <a href="tel:112">Call 112</a>
        </p>
        <p>{site.crisis.note}</p>
      </div>
    </aside>
  );
}
