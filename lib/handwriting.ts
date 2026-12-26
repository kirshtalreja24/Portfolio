import glyphs from "@/data/hershey-script.json";
import { seeded } from "./zine";

// Hershey script font (A. V. Hershey, U.S. National Bureau of Standards): [left, right, strokes].
type Glyph = [left: number, right: number, strokes: [number, number][][]];
const GLYPHS = glyphs as unknown as Record<string, Glyph>;

export interface Hand {
  name: string;
  slant: number;
  /** How unsteady the hand is. */
  jitter: number;
  spread: number;
  pen: number;
}

export const HANDS: Hand[] = [
  { name: "Careful", slant: 0, jitter: 0, spread: 1, pen: 4 },
  { name: "Late for class", slant: 0.38, jitter: 2.2, spread: 0.86, pen: 3.2 },
  { name: "Marker", slant: -0.12, jitter: 0.7, spread: 1.12, pen: 10 },
];

export const PAGE = { width: 560, height: 330 };
const MARGIN = 4;

/** Turns text into pen strokes, wrapped to the page and shrunk until it fits. */
export function handwrite(text: string, hand: Hand, size = 3.3): string[] {
  const strokes: string[] = [];
  const line = 29.7 * size;
  const glyphFor = (c: string) => GLYPHS[c] ?? GLYPHS["?"];
  const advance = (c: string) => (glyphFor(c)[1] - glyphFor(c)[0]) * size * hand.spread;
  let x = MARGIN;
  let y = 23.6 * size;
  let k = 0;

  for (const word of text.split(" ")) {
    const width = [...word].reduce((sum, c) => sum + advance(c), 0);
    if (x > MARGIN && x + width > PAGE.width - 22) {
      x = MARGIN;
      y += line;
    }
    for (const c of word) {
      const [left, , paths] = glyphFor(c);
      if (x + advance(c) > PAGE.width - 10) {
        x = MARGIN;
        y += line;
      }
      const lift = (seeded(k + 3) - 0.5) * hand.jitter * 5;
      const grow = 1 + (seeded(k + 9) - 0.5) * hand.jitter * 0.09;
      k++;
      paths.forEach((path, si) => {
        const points = path.map(([px, py], pi) => {
          const gy = py * size * grow;
          const wobble = (seeded(k * 31 + pi + si) - 0.5) * hand.jitter;
          return [
            x + (px - left) * size * hand.spread * grow - (gy - 9 * size) * hand.slant + wobble,
            y + gy + lift,
          ];
        });
        const at = ([a, b]: number[]) => `${a.toFixed(1)} ${b.toFixed(1)}`;
        let d = `M${at(points[0])}`;
        for (let i = 1; i < points.length - 1; i++) {
          const [a, b] = [points[i], points[i + 1]];
          d += `Q${at(a)} ${at([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2])}`;
        }
        strokes.push(`${d}L${at(points[points.length - 1])}`);
      });
      x += advance(c);
    }
    x += 13 * size * hand.spread;
  }
  return y > 290 && size > 1.2 ? handwrite(text, hand, size * 0.85) : strokes;
}
