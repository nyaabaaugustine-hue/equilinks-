"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type ConnectionInfo = { saveData?: boolean; effectiveType?: string };

/**
 * The clip the hero plays, served by Cloudinary instead of from /public. Played
 * through a plain video element so it can be cropped to the band; the origin is
 * allowed in the media-src directive of the content security policy.
 */
const CLIP_SRC =
  "https://res.cloudinary.com/dx1nrew3h/video/upload/q_auto:low,w_1440/v1796062512/Two_women_sitting_on_couch_starting_finance_chat_while_data_char_d563hj.mp4";

/**
 * Decorative hero backdrop.
 *
 * The poster still is what every screen gets first: phones and frugal
 * connections keep the look without the clip's bytes. The video is only mounted
 * on wider screens, for visitors who have not asked for reduced motion and are
 * not on a save-data or 2G connection — the hero reads the same either way.
 * It is also mounted only after the page has loaded, so its download never
 * competes with the poster and fonts that decide how fast the page feels.
 */
export function HeroVideo() {
  const [playClip, setPlayClip] = useState(false);
  const [afterLoad, setAfterLoad] = useState(false);

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 900px)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () => {
      const connection = (navigator as Navigator & { connection?: ConnectionInfo }).connection;
      const frugal =
        connection?.saveData === true ||
        connection?.effectiveType === "slow-2g" ||
        connection?.effectiveType === "2g";

      setPlayClip(wide.matches && !reducedMotion.matches && !frugal);
    };

    update();
    wide.addEventListener("change", update);
    reducedMotion.addEventListener("change", update);

    return () => {
      wide.removeEventListener("change", update);
      reducedMotion.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    // Hydration can land after `load` on a cached page, so check once first.
    if (document.readyState === "complete") {
      setAfterLoad(true);
      return;
    }
    const onLoad = () => setAfterLoad(true);
    window.addEventListener("load", onLoad, { once: true });
    return () => window.removeEventListener("load", onLoad);
  }, []);

  return (
    <div className="hero-v2-backdrop" aria-hidden="true">
      {/* The backdrop is full-bleed at every width, so the hint is the viewport. */}
      <Image src="/images/therapy-poster.jpg" alt="" fill priority sizes="100vw" />
      {/* The clip fades in once a frame is decoded, so the still shows instead of a black box. */}
      {playClip && afterLoad ? (
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onCanPlay={(event) => {
            event.currentTarget.dataset.ready = "true";
          }}
        >
          <source src={CLIP_SRC} type="video/mp4" />
        </video>
      ) : null}
    </div>
  );
}
