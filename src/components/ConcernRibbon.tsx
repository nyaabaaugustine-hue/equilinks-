/**
 * Slow editorial marquee of the concerns the practice can discuss. It repeats
 * content already listed accessibly further down the page, so the whole strip is
 * hidden from assistive technology and pauses when motion is reduced.
 */
export function ConcernRibbon({ items }: { items: readonly string[] }) {
  const loop = [...items, ...items];

  return (
    <div className="ribbon" aria-hidden="true">
      <div className="ribbon-track">
        {loop.map((item, index) => (
          <span className="ribbon-item" key={`${item}-${index}`}>
            {item}
            <i className="ribbon-sep">✦</i>
          </span>
        ))}
      </div>
    </div>
  );
}
