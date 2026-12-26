/** Where a spoke ends, and optionally how far out its last ring sits (defaults to 92% of the way). */
export type Spoke = [x: number, y: number, outer?: number];

type WebProps = {
  className: string;
  viewBox: string;
  center: [number, number];
  /** In angular order. */
  spokes: Spoke[];
  rings: number;
  /** Join the last spoke back to the first. */
  closed?: boolean;
  /** Spin the web in on load. */
  animate?: boolean;
};

export default function Web({ className, viewBox, center, spokes, rings, closed, animate }: WebProps) {
  const [cx, cy] = center;
  const arms = spokes.map(([x, y, outer]) => {
    const length = Math.hypot(x - cx, y - cy);
    return { ux: (x - cx) / length, uy: (y - cy) / length, outer: outer ?? length * 0.92 };
  });

  const ringPath = (ring: number) =>
    arms
      .map((a, i) => {
        if (i === arms.length - 1 && !closed) return "";
        const b = arms[(i + 1) % arms.length];
        const ra = (a.outer * ring) / rings;
        const rb = (b.outer * ring) / rings;
        const [x1, y1] = [cx + a.ux * ra, cy + a.uy * ra];
        const [x2, y2] = [cx + b.ux * rb, cy + b.uy * rb];
        // Thread sags toward the hub in proportion to the gap it spans.
        const mx = (x1 + x2) / 2;
        const my = (y1 + y2) / 2;
        const sag = (0.6 * Math.hypot(x2 - x1, y2 - y1)) / Math.hypot(mx - cx, my - cy);
        const qx = mx + (cx - mx) * sag;
        const qy = my + (cy - my) * sag;
        return `M${x1.toFixed(1)} ${y1.toFixed(1)}Q${qx.toFixed(1)} ${qy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
      })
      .join("");

  const thread = (d: string, delay: number) => (
    <path
      key={d}
      d={d}
      pathLength={animate ? 1 : undefined}
      className={animate ? "spin" : undefined}
      vectorEffect={animate ? undefined : "non-scaling-stroke"}
      style={animate ? { animationDelay: `${delay.toFixed(2)}s` } : undefined}
    />
  );

  return (
    <svg viewBox={viewBox} className={className} fill="none" stroke="currentColor" aria-hidden="true">
      {spokes.map(([x, y], i) => thread(`M${cx} ${cy}L${x} ${y}`, i * 0.015))}
      {Array.from({ length: rings }, (_, i) => thread(ringPath(i + 1), 0.35 + i * 0.07))}
    </svg>
  );
}
