"use client";

import { useEffect, useLayoutEffect, useRef } from "react";

import { ShimmeringText } from "./ShimmeringText";

const steps = [
  {
    n: "01",
    title: "Send an enquiry",
    body: "Tell us what kind of support you are looking for. A short note is enough; no clinical detail is needed."
  },
  {
    n: "02",
    title: "Talk it through",
    body: "The team responds to discuss what you need and whether the practice is the right fit for it."
  },
  {
    n: "03",
    title: "Arrange a first meeting",
    body: "You agree a time and format, and the practical details are confirmed before anything is booked."
  },
  {
    n: "04",
    title: "Continue at your pace",
    body: "Support carries on in a way that suits you, with the plan reviewed together as things change."
  }
];

/* Layout effects are correct here: the reveal's hidden state has to be in place
   before the first paint, otherwise the section would flash. On the server there
   is nothing to lay out, so it falls back to a normal effect. */
const useIsomorphicLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * How an enquiry becomes an appointment, written as process rather than promise.
 *
 * The parts are revealed as they enter the viewport. The "reveal-ready" class is
 * added from script, so without JavaScript every part simply stays visible.
 *
 * The shimmering lines are held still whenever the section is off screen: it is
 * a per-character animation, and letting it run behind the rest of the page
 * costs frames for light nobody is looking at.
 */
export function ProcessSteps() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useIsomorphicLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const targets = [
      section.querySelector(".process-head"),
      section.querySelector(".process-list"),
      ...Array.from(section.querySelectorAll(".process-step"))
    ].filter((node): node is Element => node !== null);

    const showAll = () => targets.forEach((node) => node.classList.add("is-in"));

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      typeof IntersectionObserver === "undefined"
    ) {
      showAll();
      return;
    }

    section.classList.add("reveal-ready");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.2, rootMargin: "0px 0px -6% 0px" }
    );

    targets.forEach((node) => observer.observe(node));

    /* Paused from script only, so the shimmer still runs where JavaScript is
       unavailable. The margin starts it just before the section appears and
       stops it just after it leaves, rather than on the exact edge. */
    const shimmerObserver = new IntersectionObserver(
      ([entry]) => {
        section.classList.toggle("is-shimmer-paused", !entry.isIntersecting);
      },
      { threshold: 0, rootMargin: "120px 0px 120px 0px" }
    );

    shimmerObserver.observe(section);

    return () => {
      observer.disconnect();
      shimmerObserver.disconnect();
    };
  }, []);

  return (
    <section className="process section-pad" id="process" ref={sectionRef}>
      <div className="process-head">
        <span className="eyebrow">What happens next</span>
        <h2>
          A clear path from <em>first contact.</em>
        </h2>
        <p>
          Reaching out is often the hardest part. Here is what follows, so there are no
          surprises between an enquiry and a first conversation.
        </p>
      </div>
      <ol className="process-list">
        {steps.map((step) => (
          <li className="process-step" key={step.n}>
            <span className="process-n" aria-hidden="true">{step.n}</span>
            <h3>
              <ShimmeringText text={step.title} wave />
            </h3>
            <p>
              <ShimmeringText text={step.body} />
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
