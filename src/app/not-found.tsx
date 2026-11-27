import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="page-hero">
      <span className="eyebrow">Page not found</span>
      <h1>We could not find <em>that page.</em></h1>
      <p>The link may be out of date. You can return home, browse the services, or get in touch with the practice.</p>
      <div className="hero-actions" style={{ justifyContent: "center" }}>
        <Link href="/" className="button button-primary">
          Return home <ArrowRight size={16} aria-hidden="true" />
        </Link>
        <Link href="/services" className="button button-outline">Explore services</Link>
      </div>
    </section>
  );
}
