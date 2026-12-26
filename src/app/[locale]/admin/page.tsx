import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Link } from "@/i18n/navigation";
import { readRecords } from "@/lib/enquiry-store";
import { localeAlternates } from "@/lib/localeMetadata";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: "Admin Dashboard Preview",
    robots: { index: false, follow: false },
    alternates: localeAlternates("/admin", locale)
  };
}

// Records are read from the host's local store on every request, so this page
// must never be prerendered.
export const dynamic = "force-dynamic";

function formatReceived(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "Unknown";
  return date.toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit"
  });
}

function labelFor(record: { kind: string; fields: Record<string, unknown> }): string {
  if (record.kind === "appointment") return String(record.fields.service ?? "Appointment request");
  const interest = record.fields.interest ? String(record.fields.interest) : "Enquiry";
  const organisation = record.fields.organisation ? String(record.fields.organisation) : "";
  return organisation ? `${interest} · ${organisation}` : interest;
}

export default async function AdminPreview() {
  if (process.env.NODE_ENV === "production" && process.env.ENABLE_ADMIN_PREVIEW !== "true") {
    notFound();
  }
  const records = await readRecords(40);
  const appointments = records.filter((record) => record.kind === "appointment");
  const enquiries = records.filter((record) => record.kind === "enquiry");

  return (
    <section className="admin-preview section-pad">
      <span className="eyebrow">Internal preview</span>
      <h1>Equilinks <em>workspace.</em></h1>
      <p className="admin-notice" role="note">
        This is a read-only view of requests this host has stored, not a secured admin system. It is not indexed by
        search engines and is blocked in production unless <code>ENABLE_ADMIN_PREVIEW=true</code> is set. Do not enter
        client information on this page.
      </p>

      <div className="admin-stats">
        <article>
          <span className="admin-badge">Local store</span>
          <small>Appointment requests</small>
          <strong>{appointments.length}</strong>
          <span>Pending review</span>
        </article>
        <article>
          <span className="admin-badge">Local store</span>
          <small>Enquiries</small>
          <strong>{enquiries.length}</strong>
          <span>New leads</span>
        </article>
        <article>
          <span className="admin-badge">Preview data</span>
          <small>Published resources</small>
          <strong>—</strong>
          <span>Content library</span>
        </article>
      </div>

      <div className="admin-panel">
        <h2>Latest requests</h2>
        {records.length === 0 ? (
          <p>
            Nothing stored on this host yet. Submissions are written to <code>.data/requests.jsonl</code> only where
            the filesystem is writable; on an ephemeral host they are not kept.
          </p>
        ) : (
          <dl className="credential-list">
            {records.map((record) => (
              <div key={`${record.reference}-${record.receivedAt}`}>
                <dt>{record.reference}</dt>
                <dd>
                  {labelFor(record)} — {formatReceived(record.receivedAt)}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </div>

      <div className="admin-panel">
        <h2>Next implementation steps</h2>
        <ul>
          <li>Choose a database and replace the local file store with it, keeping the same route contract.</li>
          <li>Set <code>RESEND_API_KEY</code> and a notification recipient so staff are emailed about each request.</li>
          <li>Set <code>ENQUIRY_RETENTION_DAYS</code> so stored requests are deleted on a schedule the practice can defend.</li>
          <li>Implement authenticated staff access and server-side role-based control.</li>
          <li>Add reviewed content publishing and CSV export with PII safeguards.</li>
        </ul>
        <Link href="/" className="text-link">Return to website</Link>
      </div>
    </section>
  );
}
