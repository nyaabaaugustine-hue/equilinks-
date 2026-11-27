import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Admin Dashboard Preview",
  robots: { index: false, follow: false }
};

export default function AdminPreview() {
  return (
    <section className="admin-preview section-pad">
      <span className="eyebrow">Internal preview</span>
      <h1>Equilinks <em>workspace.</em></h1>
      <p className="admin-notice" role="note">
        This is a visual placeholder, not a secured admin system. It is not indexed by search engines and is blocked in
        production unless <code>ENABLE_ADMIN_PREVIEW=true</code> is set. Do not enter client information on this page.
      </p>

      <div className="admin-stats">
        <article>
          <span className="admin-badge">Preview data</span>
          <small>Appointment requests</small>
          <strong>—</strong>
          <span>Pending review</span>
        </article>
        <article>
          <span className="admin-badge">Preview data</span>
          <small>Corporate enquiries</small>
          <strong>—</strong>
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
        <h2>Next implementation steps</h2>
        <ul>
          <li>Connect a database and migrations, then persist the requests the forms already validate.</li>
          <li>Implement authenticated staff access and server-side role-based control.</li>
          <li>Build appointment and corporate lead management with an audit trail.</li>
          <li>Add reviewed content publishing and CSV export with PII safeguards.</li>
        </ul>
        <Link href="/" className="text-link">Return to website</Link>
      </div>
    </section>
  );
}
