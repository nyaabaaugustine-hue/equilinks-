import Image from "next/image";

/**
 * Static hero backdrop. The previous looping video has been removed; the poster
 * still provides the same first-paint look without the clip's bytes.
 */
export function HeroVideo() {
  return (
    <div className="hero-v2-backdrop" aria-hidden="true">
      <Image src="/images/therapy-poster.jpg" alt="" fill priority sizes="100vw" />
    </div>
  );
}