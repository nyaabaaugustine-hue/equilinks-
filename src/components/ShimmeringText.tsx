import { Fragment, type CSSProperties, type ReactNode } from "react";

type ShimmeringTextProps = {
  /** The line to render. Spaces become ordinary word breaks. */
  text: string;
  /** Colour the characters rest in. Defaults to the inherited colour. */
  baseColor?: string;
  /** Colour of the travelling light. Defaults to the warm brand accent. */
  shimmerColor?: string;
  /** One full pass of the light plus its rest, in milliseconds. */
  duration?: number;
  /** Lift each character slightly as the light reaches it. */
  wave?: boolean;
  className?: string;
};

/**
 * A band of light that travels a line: every character warms as it is reached
 * and cools behind the light, then the line rests before the next pass.
 *
 * The visible characters are marked as decoration, and the untouched string is
 * rendered once for assistive technology, so a screen reader reads a normal
 * sentence rather than a stream of letters. The animation lives in CSS and
 * rests completely under `prefers-reduced-motion: reduce`.
 */
export function ShimmeringText({
  text,
  baseColor,
  shimmerColor,
  duration = 7000,
  wave = false,
  className
}: ShimmeringTextProps) {
  const words: { characters: ReactNode[] }[] = [];
  let index = 0;

  for (const word of text.split(/\s+/).filter(Boolean)) {
    const characters = Array.from(word).map((character) => {
      const position = index++;
      return (
        <span
          className="shimmer-char"
          key={`${character}-${position}`}
          style={{ "--shimmer-index": position } as CSSProperties}
        >
          {character}
        </span>
      );
    });

    words.push({ characters });
  }

  /* The light crosses in the first third of the cycle; the rest is the pause
     that keeps the movement from feeling busy. */
  const step = (duration * 0.3) / Math.max(index, 1);

  const style = {
    "--shimmering-text-duration": `${duration}ms`,
    "--shimmer-step": `${step}ms`,
    ...(baseColor ? { "--shimmering-text-color": baseColor } : null),
    ...(shimmerColor ? { "--shimmering-text-shimmer-color": shimmerColor } : null)
  } as CSSProperties;

  const rootClassName = ["shimmer", wave ? "shimmer-wave" : null, className].filter(Boolean).join(" ");

  return (
    <span data-slot="shimmering-text" className={rootClassName} style={style}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, wordIndex) => (
          <Fragment key={`word-${wordIndex}`}>
            <span className="shimmer-word">{word.characters}</span>
            {wordIndex < words.length - 1 ? " " : null}
          </Fragment>
        ))}
      </span>
    </span>
  );
}
