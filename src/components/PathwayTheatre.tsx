"use client";

import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import type { Service } from "@/content/services";

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Editorial pathway slider. The track is a native horizontal scroller with CSS
 * scroll-snap, so it can be swiped, trackpad-scrolled and reached by keyboard
 * without JavaScript; the script only keeps the counter, rail and arrows in step
 * with the scroll position.
 */
export function PathwayTheatre({ services }: { services: Service[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [announcement, setAnnouncement] = useState("");
  const last = services.length - 1;

  const goTo = useCallback(
    (index: number, announce = true) => {
      const track = trackRef.current;
      if (!track) return;
      const next = Math.max(0, Math.min(last, index));
      const target = track.children[next] as HTMLElement | undefined;
      if (!target) return;
      const pad = parseFloat(getComputedStyle(track).paddingLeft) || 0;
      const offset =
        target.getBoundingClientRect().left - track.getBoundingClientRect().left - pad;
      track.scrollTo({
        left: track.scrollLeft + offset,
        behavior: prefersReducedMotion() ? "auto" : "smooth"
      });
      // Only speak changes the visitor asked for; automatic rotation would
      // otherwise interrupt screen-reader users every few seconds.
      if (announce) {
        const service = services[next];
        if (service) {
          setAnnouncement(`Pathway ${next + 1} of ${services.length}: ${service.title}`);
        }
      }
    },
    [last, services]
  );

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let frame = 0;
    const read = () => {
      frame = 0;
      const pad = parseFloat(getComputedStyle(track).paddingLeft) || 0;
      const edge = track.getBoundingClientRect().left + pad;
      let nearest = 0;
      let best = Infinity;
      Array.from(track.children).forEach((child, index) => {
        const distance = Math.abs((child as HTMLElement).getBoundingClientRect().left - edge);
        if (distance < best) {
          best = distance;
          nearest = index;
        }
      });
      setActive(nearest);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(read);
    };

    track.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    read();
    return () => {
      track.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (prefersReducedMotion()) setPlaying(false);
  }, []);

  // Automatic rotation: advance every 4s, looping back to the first pathway.
  // The timer restarts on every change of slide, so a manual move gets a full
  // 4 seconds before the next automatic one.
  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      goTo(active === last ? 0 : active + 1, false);
    }, 4000);
    return () => window.clearTimeout(timer);
  }, [active, playing, last, goTo]);

  const onKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(active + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(active - 1);
    }
  };

  return (
    <section className="theatre" aria-labelledby="theatre-title" onKeyDown={onKeyDown}>
      <div className="theatre-head">
        <div>
          <span className="eyebrow">Six pathways</span>
          <h2 id="theatre-title">
            Six pathways, <em>one starting point.</em>
          </h2>
          <p className="theatre-lede">
            Care for individuals, couples, families, children, groups and organisations, in
            Sakumono and online where appropriate. Move through to see who each pathway is for.
          </p>
        </div>
        <div className="theatre-controls">
          <p className="theatre-count">
            <strong>{String(active + 1).padStart(2, "0")}</strong> / {String(services.length).padStart(2, "0")}
          </p>
          <button
            type="button"
            className="theatre-btn"
            onClick={() => goTo(active - 1)}
            disabled={active === 0}
            aria-label="Previous pathway"
          >
            <ArrowLeft size={17} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="theatre-btn"
            onClick={() => goTo(active + 1)}
            disabled={active === last}
            aria-label="Next pathway"
          >
            <ArrowRight size={17} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="theatre-btn theatre-btn--motion"
            onClick={() => setPlaying((value) => !value)}
            aria-label={playing ? "Pause automatic rotation" : "Resume automatic rotation"}
          >
            {playing ? (
              <Pause size={14} aria-hidden="true" />
            ) : (
              <Play size={14} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <div className="theatre-track" ref={trackRef} aria-label="Support pathways">
        {services.map((service, index) => (
          <div
            key={service.id}
            className={`theatre-slide${index === active ? " is-active" : ""}`}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${services.length}: ${service.title}`}
          >
            <div className="theatre-card">
              <Image
                src={service.image}
                alt={service.alt}
                fill
                sizes="(max-width: 1200px) 80vw, 1000px"
                loading={index === 0 ? "eager" : "lazy"}
              />
              <div className="theatre-caption">
                <span className="theatre-no">{service.n}</span>
                <h3>{service.cardTitle}</h3>
                <p>{service.cardDescription}</p>
                <div className="theatre-foot">
                  <span className="theatre-who">{service.who}</span>
                  <Link href={`/services/${service.id}`} className="theatre-link">
                    Explore this pathway <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <ol className="theatre-rail">
        {services.map((service, index) => (
          <li key={service.id}>
            <button
              type="button"
              onClick={() => goTo(index)}
              aria-current={index === active ? "true" : undefined}
              aria-label={`Show pathway ${service.n}: ${service.title}`}
            >
              <span>{service.n}</span>
              <strong>{service.cardTitle}</strong>
            </button>
          </li>
        ))}
      </ol>

      <p className="sr-only" aria-live="polite">
        {announcement}
      </p>
    </section>
  );
}
