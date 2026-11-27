"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function ErrorBoundary({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="page-hero">
      <span className="eyebrow">Something went wrong</span>
      <h1>This page could not <em>load.</em></h1>
      <p>Please try again. If the problem continues, call the practice and the team will help you directly.</p>
      <div className="hero-actions" style={{ justifyContent: "center" }}>
        <button type="button" className="button button-primary" onClick={reset}>
          Try again
        </button>
        <Link href="/contact" className="button button-outline">Contact the practice</Link>
      </div>
    </section>
  );
}
