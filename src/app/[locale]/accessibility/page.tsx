import type { Metadata } from "next";
import { Link } from "@/i18n/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { site } from "@/content/site";
import { localeAlternates } from "@/lib/localeMetadata";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return {
    title: "Accessibility",
    description:
      "How the Equilinks website aims to meet accessibility standards, known limitations, and how to tell us about a barrier.",
    alternates: localeAlternates("/accessibility", locale)
  };
}

export default function AccessibilityPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Accessibility" }]} />
      <section className="page-hero">
        <span className="eyebrow">Accessibility</span>
        <h1>A site that should be <em>usable by everyone.</em></h1>
        <p>
          Equilinks wants people to be able to find support without additional barriers. This page explains what we
          aim for, what we know still needs work, and how to tell us when something gets in your way.
        </p>
      </section>

      <section className="section-pad">
        <div className="intro-copy" style={{ maxWidth: 760, margin: "0 auto" }}>
          <h2>What we aim for</h2>
          <p>
            The site is built to follow the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA where
            practicable. That includes keyboard navigation, visible focus states, text alternatives for images,
            sufficient colour contrast and support for reduced motion.
          </p>

          <h2>Known limitations</h2>
          <p>
            Some photography is currently placeholder imagery pending approved practice photographs, and the
            interactive map is provided by Google, loads when it reaches the screen, and is subject to Google&apos;s own terms and privacy policy. If any embedded third-party
            content is difficult to use, the address and directions link are available as text on the contact page.
          </p>

          <h2>Tell us about a barrier</h2>
          <p>
            If something on this site is difficult to use, please tell us what happened and which page you were on.
            Email <a className="text-link" href={`mailto:${site.email}`}>{site.email}</a> or{" "}
            <Link className="text-link" href="/contact">use the contact form</Link>. We will respond and, where we
            can, provide the information in another format.
          </p>
        </div>
      </section>
    </>
  );
}
