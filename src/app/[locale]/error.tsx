"use client";

import { Link } from "@/i18n/navigation";
import { useEffect } from "react";
import { site, telHref } from "@/content/site";

export default function ErrorBoundary({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <>
      <section className="page-hero">
        <span className="eyebrow">Something went wrong</span>
        <h1>This page could not <em>load.</em></h1>
        <p>Please try again. If the problem continues, call the practice and the team will help you directly.</p>
        <div className="hero-actions">
          <button type="button" className="button button-primary" onClick={reset}>
            Try again
          </button>
          <Link href="/contact" className="button button-outline">Contact the practice</Link>
        </div>
      </section>

      <ul className="state-cards" aria-label="Suggested pages">
        <li>
          <Link href="/">
            <span className="eyebrow">Start again</span>
            <h2>Home</h2>
            <p>The practice overview and the six service pathways.</p>
          </Link>
        </li>
        <li>
          <Link href="/services">
            <span className="eyebrow">Support</span>
            <h2>Our services</h2>
            <p>What the practice offers, and who each pathway is for.</p>
          </Link>
        </li>
        <li>
          <Link href="/faq">
            <span className="eyebrow">Questions</span>
            <h2>Questions &amp; answers</h2>
            <p>Appointments, confidentiality, first sessions and fees.</p>
          </Link>
        </li>
      </ul>

      <p className="state-phone">
        Prefer to talk? <a href={telHref(site.phones[0])}>Call {site.phones[0]}</a> during opening hours.
      </p>
    </>
  );
}
