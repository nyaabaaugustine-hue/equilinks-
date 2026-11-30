"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type ConnectionInfo = { saveData?: boolean; effectiveType?: string };

/**
 * The clip the hero plays, streamed by Cloudinary's player rather than served
 * as a local MP4. Silent, looping and without controls so it can sit under the
 * copy as a backdrop.
 */
const PLAYER_SRC =
  "https://player.cloudinary.com/embed/?cloud_name=dx1nrew3h&public_id=Two_women_sitting_on_couch_starting_finance_chat_while_data_char_d563hj&autoplay=true&muted=true&loop=true&controls=false";

/**
 * Decorative hero backdrop.
 *
 * The poster still is what every screen gets first: phones and frugal
 * connections keep the look without paying for a third-party player. The embed
 * is only mounted on wider screens, for visitors who have not asked for
 * reduced motion and are not on a save-data or 2G connection — the hero reads
 * the same either way.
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
      {/* The backdrop is full-bleed at every width, so the hint is the viewport. */}
      <Image src="/images/therapy-poster.jpg" alt="" fill priority sizes="100vw" />
      {playClip ? (
        <iframe
          className="hero-v2-clip"
          src={PLAYER_SRC}
          title="Decorative background video"
          tabIndex={-1}
          allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      ) : null}
    </div>
  );
}
