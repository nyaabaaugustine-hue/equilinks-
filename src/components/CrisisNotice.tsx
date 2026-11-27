import { site } from "@/content/site";

export function CrisisNotice() {
  return (
    <aside className="crisis-notice" aria-label="Urgent help">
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
