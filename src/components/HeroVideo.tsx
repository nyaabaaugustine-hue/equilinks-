"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type ConnectionInfo = { saveData?: boolean; effectiveType?: string };

/**
 * Decorative hero backdrop.
 *
 * The poster still is what every screen gets: it is a frame of the clip served
 * at display size, so phones and frugal connections keep the look without the
 * video bytes. The clip itself is only mounted on wider
 * screens, for visitors who have not asked for reduced motion and are not on a
 * save-data or 2G connection — the hero reads the same either way.
 */
export function HeroVideo() {
  const [playClip, setPlayClip] = useState(false);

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

  return (
    <div className="hero-v2-backdrop" aria-hidden="true">
      <Image src="/images/therapy-poster.jpg" alt="" fill priority sizes="(max-width: 900px) 100vw, 1200px" />
      {/* The clip fades in once a frame is decoded, so the still shows instead of a black box. */}
      {playClip ? (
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
          <source src="/images/therapy.mp4" type="video/mp4" />
        </video>
      ) : null}
    </div>
  );
}
