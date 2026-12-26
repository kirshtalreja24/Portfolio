/** Hand-scratched shapes for the zine. Pure, so the server and the browser draw the same ones. */

/** Repeatable pseudo-random number in [0, 1), so irregularities never change between renders. */
export function seeded(n: number) {
  const x = Math.sin(n * 127.1 + 11.7) * 43758.5453;
  return x - Math.floor(x);
}

const at = (x: number, y: number) => `${x.toFixed(1)} ${y.toFixed(1)}`;

/** One take of a cobweb scratched with a ruler and a blunt pen. */
export function scratchWeb(take: number) {
  const RAYS = 17;
  const RINGS = 9;
  const [cx, cy] = [455, 330];
  let k = 0;
  const jitter = () => (seeded(k++ + take * 97) - 0.5) * 9;
  const angle = (i: number) => (((i % RAYS) + (seeded((i % RAYS) + 60) - 0.5) * 0.5) / RAYS) * Math.PI * 2;

  let d = "";
  for (let i = 0; i < RAYS; i++) {
    const length = i % 2 ? 1300 : (330 + seeded(i + 3) * 190) * 1.12;
    d += `M${at(cx + jitter(), cy + jitter())}`;
    d += `L${at(cx + Math.cos(angle(i)) * length + jitter() * 2, cy + Math.sin(angle(i)) * length + jitter() * 2)}`;
  }
  for (let ring = 0; ring < RINGS; ring++) {
    const r = 42 + ring * 46 + ring * ring * 1.6;
    for (let i = 0; i < RAYS; i++) {
      const x1 = cx + Math.cos(angle(i)) * r + jitter();
      const y1 = cy + Math.sin(angle(i)) * r + jitter();
      const x2 = cx + Math.cos(angle(i + 1)) * r + jitter();
      const y2 = cy + Math.sin(angle(i + 1)) * r + jitter();
      // A few threads are missing.
      if (seeded(i * 7 + ring) < 0.07) continue;
      const mx = (x1 + x2) / 2 + (cx - (x1 + x2) / 2) * 0.1;
      const my = (y1 + y2) / 2 + (cy - (y1 + y2) / 2) * 0.1;
      // The strokes overshoot where they meet the rays.
      d += `M${at(x1 + (x1 - mx) * 0.09, y1 + (y1 - my) * 0.09)}L${at(mx, my)}`;
      d += `L${at(x2 + (x2 - mx) * 0.09, y2 + (y2 - my) * 0.09)}`;
    }
  }
  return d;
}

/** A price-sticker star in a 100 by 100 box. */
export const STAR = `M${Array.from({ length: 28 }, (_, i) => {
  const a = (i / 28) * Math.PI * 2;
  const r = i % 2 ? 37 : 46 + seeded(i) * 4;
  return at(50 + Math.cos(a) * r, 50 + Math.sin(a) * r);
}).join("L")}Z`;
