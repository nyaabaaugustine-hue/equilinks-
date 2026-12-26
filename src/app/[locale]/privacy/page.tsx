import type { Metadata } from "next";
import { Link } from "@/i18n/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { site } from "@/content/site";
import { localeAlternates } from "@/lib/localeMetadata";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: "Privacy",
    description:
      "How Equilinks handles personal information sent through this website, and how to contact the practice about your data.",
    alternates: localeAlternates("/privacy", locale)
  };
}

export default function PrivacyPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Privacy" }]} />

      <section className="page-hero legal-page">
        <span className="eyebrow">Privacy</span>
        <h1>Your information deserves <em>care.</em></h1>
        <p>This summary explains what happens to information you send through this website, and who to contact with a question or request.</p>
        <p className="legal-meta">Interim summary · last updated 27 November 2026</p>
      </section>

      <section className="section-pad">
        <div className="legal-measure">
          <nav className="legal-toc" aria-label="On this page">
            <h2>On this page</h2>
            <ol>
              <li><a href="#what-you-send">What you send through this site</a></li>
              <li><a href="#what-not-to-send">What not to send</a></li>
              <li><a href="#consent">Consent and withdrawal</a></li>
              <li><a href="#who-to-contact">Who to contact</a></li>
            </ol>
          </nav>

          <h2 id="what-you-send">What you send through this site</h2>
          <p>
            The appointment and enquiry forms ask for your name, contact details, the type of support you are
            interested in and a short message. These details are used to respond to your request and arrange an
            appointment. They are not used for marketing, and they are not shared with employers or other third
            parties for their own purposes.
          </p>

          <h2 id="what-not-to-send">What not to send</h2>
          <p>
            Please do not include diagnoses, trauma histories, clinical notes or other sensitive health information in
            these forms. There is no document upload, and no clinical record is created or kept through this website.
          </p>

          <h2 id="consent">Consent and withdrawal</h2>
          <p>
            Submitting a form asks for your confirmation that the practice may contact you. You can withdraw that
            consent at any time by contacting the practice and asking for your enquiry to be removed.
          </p>

          <h2 id="who-to-contact">Who to contact</h2>
          <p>
            Email <a className="text-link" href={`mailto:${site.email}`}>{site.email}</a> or{" "}
            <Link className="text-link" href="/contact">use the contact form</Link>. The practice will respond to
            questions about your information and to requests for access or deletion.
          </p>

          <p className="small-note">
            A full privacy notice, reviewed against applicable Ghanaian data-protection requirements, will replace
            this summary before the website is launched. The practice&apos;s clinical records are held separately and
            are not managed through this website.
          </p>
        </div>
      </section>
    </>
  );
}
