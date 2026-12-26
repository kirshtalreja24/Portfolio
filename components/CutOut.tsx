"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { prefersReducedMotion } from "@/lib/motion";
import { seeded } from "@/lib/zine";

const [PINK, YELLOW, BLACK, WHITE, GREY] = ["#ff3b8d", "#f3fb3c", "#0e0e0e", "#fff", "#d9d9d5"];

/** `size` fits the capitals to the scrap, `pad` centres them on it. */
const SCRAPS = [
  { font: "var(--font-anton)", paper: BLACK, ink: WHITE, size: 1.02, pad: "0.012em 0 0" },
  { font: "var(--font-abril)", paper: WHITE, ink: BLACK, size: 0.98, pad: "0 0 0.068em" },
  { font: "var(--font-mono-one)", paper: PINK, ink: BLACK, size: 0.74, pad: "0.074em 0 0" },
  { font: "var(--font-slab)", paper: GREY, ink: BLACK, size: 0.84, pad: "0.076em 0 0" },
  { font: "var(--font-blackletter)", paper: WHITE, ink: BLACK, size: 1.06, pad: "0 0 0.002em" },
  { font: "var(--font-bowlby)", paper: YELLOW, ink: BLACK, size: 0.76, pad: "0.086em 0 0" },
  { font: "var(--font-anton)", paper: PINK, ink: WHITE, size: 1.06, pad: "0.012em 0 0" },
  { font: "var(--font-abril)", paper: BLACK, ink: YELLOW, size: 0.94, pad: "0 0 0.068em" },
  { font: "var(--font-slab)", paper: BLACK, ink: WHITE, size: 0.8, pad: "0.076em 0 0" },
];
const BLACKLETTER = 4;

/** Letters too wide for their scrap at the usual size, as `letter + scrap index`. */
const SIZE_FIXES: Record<string, number> = { I2: 0.53, I4: 0.87, R4: 1.05, S4: 0.93, O4: 0.93, M4: 1.04, N3: 0.81 };

const WIDTHS: Record<string, number> = {
  K: 0.88, I: 0.58, R: 0.87, S: 0.8, H: 0.91, T: 0.82, A: 0.88, L: 0.78,
  E: 0.8, J: 0.76, W: 1.16, O: 0.87, D: 0.88, P: 0.82, M: 1.09, N: 0.89,
};

const CUTS = [
  "polygon(3% 0,100% 4%,96% 98%,0 100%)",
  "polygon(0 5%,97% 0,100% 96%,4% 100%)",
  "polygon(2% 2%,52% 0,100% 3%,97% 100%,0 96%)",
  "polygon(0 0,95% 3%,100% 100%,45% 97%,3% 100%)",
];

/** `avoid` lists papers that would vanish against what a letter lies on; `after` delays its entrance. */
const WORDS = {
  kirsh: { text: "KIRSH", scraps: [0, 1, 6, 4, 3], seed: 637, after: 0, avoid: (i: number) => (i > 3 ? [BLACK] : []) },
  talreja: {
    text: "TALREJA",
    scraps: [6, 8, 1, 2, 3, 6, 5],
    seed: 650,
    after: 5,
    avoid: (i: number) => (i === 6 ? [PINK, BLACK] : i > 2 ? [BLACK] : []),
  },
  work: { text: "WORK", scraps: [6, 1, 8, 5], seed: 663, after: 0, avoid: () => [] },
  dropMe: { text: "DROP ME", scraps: [0, 1, 2, 8, 3, 6], seed: 676, after: 0, avoid: () => [YELLOW] },
  aLine: { text: "A LINE", scraps: [6, 7, 1, 0, 3], seed: 689, after: 5, avoid: () => [YELLOW] },
};

interface Letter {
  scrap: number;
  swaps: number;
  x: number;
  y: number;
}

/** Swaps the letter at `i` onto a scrap that differs from its neighbours and from itself. */
function swapLetter(letters: Letter[], i: number, char: string, avoid: string[]) {
  const paper = (n: number) => letters[n] && SCRAPS[letters[n].scrap].paper;
  const taken = [paper(i - 1), paper(i), paper(i + 1), ...avoid];
  const options = SCRAPS.map((_, k) => k).filter(
    (k) =>
      !taken.includes(SCRAPS[k].paper) &&
      SCRAPS[k].font !== SCRAPS[letters[i].scrap].font &&
      // Blackletter capitals are only legible for a few letters.
      (k !== BLACKLETTER || "SOWD".includes(char))
  );
  if (!options.length) return letters;
  const scrap = options[Math.floor(Math.random() * options.length)];
  return letters.map((l, n) => (n === i ? { ...l, scrap, swaps: l.swaps + 1 } : l));
}

/** A ransom-note word. Letters keep being swapped for new scraps, and can be dragged about. */
export default function CutOut({ word, className = "" }: { word: keyof typeof WORDS; className?: string }) {
  const { text, scraps, seed, after, avoid } = WORDS[word];
  const chars = text.replace(" ", "");
  const gapAfter = text.indexOf(" ") - 1;
  const ref = useRef<HTMLSpanElement>(null);
  const drag = useRef<{ i: number; x: number; y: number } | null>(null);
  const [letters, setLetters] = useState<Letter[]>(() => scraps.map((scrap) => ({ scrap, swaps: 0, x: 0, y: 0 })));

  useEffect(() => {
    const el = ref.current!;
    const canHover = window.matchMedia("(hover: hover)");
    let bag: number[] = [];
    let last = -1;
    const timer = setInterval(() => {
      const box = el.getBoundingClientRect();
      const offScreen = box.bottom < 0 || box.top > window.innerHeight;
      const waiting = el.closest("[data-load], [data-wait]:not([data-go])");
      // Pointing at a word holds it still.
      const pointedAt = canHover.matches && el.matches(":hover");
      if (prefersReducedMotion() || document.hidden || offScreen || waiting || pointedAt || drag.current) return;
      // Every letter gets a turn before any goes again.
      if (!bag.length) {
        bag = [...chars].map((_, i) => i).sort(() => Math.random() - 0.5);
        if (bag[0] === last) bag.push(bag.shift()!);
      }
      const i = (last = bag.shift()!);
      setLetters((now) => swapLetter(now, i, chars[i], avoid(i)));
    }, 620);
    return () => clearInterval(timer);
  }, [avoid, chars]);

  const onPointerDown = (e: PointerEvent, i: number) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { i, x: e.clientX - letters[i].x, y: e.clientY - letters[i].y };
  };
  const onPointerMove = (e: PointerEvent) => {
    const held = drag.current;
    if (!held) return;
    const [x, y] = [e.clientX - held.x, e.clientY - held.y];
    setLetters((now) => now.map((l, n) => (n === held.i ? { ...l, x, y } : l)));
  };
  const drop = () => {
    drag.current = null;
  };

  return (
    <span ref={ref} aria-hidden="true" className={`flex w-fit gap-[.04em] ${className}`}>
      {letters.map(({ scrap, swaps, x, y }, i) => {
        const char = chars[i];
        const { font, paper, ink, size: usual, pad } = SCRAPS[scrap];
        const size = SIZE_FIXES[char + scrap] ?? usual;
        const em = (n: number) => `${(n / size).toFixed(3)}em`;
        return (
          <span
            key={i}
            className={`letter ${swaps ? (swaps % 2 ? "swap-a" : "swap-b") : ""}`}
            onPointerDown={(e) => onPointerDown(e, i)}
            onPointerMove={onPointerMove}
            onPointerUp={drop}
            onPointerCancel={drop}
            style={
              {
                "--n": i + after,
                "--x": `${x}px`,
                "--y": `${y}px`,
                "--r": `${((seeded(seed + i + swaps * 31) - 0.5) * 14).toFixed(1)}deg`,
                zIndex: x || y ? 4 : undefined,
                marginTop: em((seeded(seed + i + 40) - 0.4) * 0.16),
                marginRight: i === gapAfter ? em(0.3) : undefined,
                width: em(WIDTHS[char]),
                height: em(1.24),
                padding: pad,
                background: paper,
                color: ink,
                fontFamily: font,
                fontSize: `${size}em`,
                clipPath: CUTS[(seed + i + scrap) % 4],
              } as CSSProperties
            }
          >
            {char}
          </span>
        );
      })}
    </span>
  );
}
