import type { Metadata } from "next";
import { Link } from "@/i18n/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { site } from "@/content/site";
import { localeAlternates } from "@/lib/localeMetadata";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: "Terms of Use",
    description:
      "Terms for using the Equilinks website, including appointments, information, and what the site does not provide.",
    alternates: localeAlternates("/terms", locale)
  };
}

export default function TermsPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Terms" }]} />

      <section className="page-hero legal-page">
        <span className="eyebrow">Terms</span>
        <h1>Clear information. <em>Clear expectations.</em></h1>
        <p>These terms explain how this website may be used and what it does and does not provide.</p>
        <p className="legal-meta">Interim summary · last updated 27 November 2026</p>
      </section>

      <section className="section-pad">
        <div className="legal-measure">
          <nav className="legal-toc" aria-label="On this page">
            <h2>On this page</h2>
            <ol>
              <li><a href="#advice">Information, not advice</a></li>
              <li><a href="#requests">Appointment requests</a></li>
              <li><a href="#emergency">Not an emergency service</a></li>
              <li><a href="#contact">Contact</a></li>
            </ol>
          </nav>

          <h2 id="advice">Information, not advice</h2>
          <p>
            Content on this website is general information about the practice and about mental health. It is not a
            substitute for individual assessment, diagnosis or treatment, and using this website does not create a
            therapist–client relationship.
          </p>

          <h2 id="requests">Appointment requests</h2>
          <p>
            Submitting the appointment form is a request, not a booking. An appointment exists only once the practice
            has confirmed it with you. Fees, cancellation terms and session arrangements are explained by the practice
            before an appointment is confirmed.
          </p>

          <h2 id="emergency">Not an emergency service</h2>
          <p>
            This website is not monitored continuously and cannot provide crisis support. If you or someone else is
            in immediate danger, call 112 or go to the nearest emergency department.
          </p>

          <h2 id="contact">Contact</h2>
          <p>
            Questions about these terms can be sent to{" "}
            <a className="text-link" href={`mailto:${site.email}`}>{site.email}</a> or through the{" "}
            <Link className="text-link" href="/contact">contact form</Link>.
          </p>

          <p className="small-note">
            These terms are an interim summary. Legally reviewed website terms, appointment policies and cancellation
            terms will replace them before launch.
          </p>
        </div>
      </section>
    </>
  );
}
