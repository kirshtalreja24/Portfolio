"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { prefersReducedMotion } from "@/lib/motion";
import { seeded } from "@/lib/zine";

const MESSY = [..."Messy data in."].map((char, i) => ({
  char,
  style: {
    "--a": `${((seeded(i + 210) - 0.5) * 0.9).toFixed(2)}em`,
    "--b": `${((seeded(i + 230) - 0.45) * 0.75).toFixed(2)}em`,
    "--c": `${Math.round((seeded(i + 250) - 0.5) * 130)}deg`,
  } as CSSProperties,
}));

/** The first line tidies itself up, then the second is fed out from under it. Pointing at it replays it. */
export default function Headline() {
  const ref = useRef<HTMLHeadingElement>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const busy = useRef(false);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const replay = () => {
    const el = ref.current!;
    if (busy.current || !("go" in el.dataset) || prefersReducedMotion()) return;
    busy.current = true;
    delete el.dataset.go;
    timers.current = [
      setTimeout(() => (el.dataset.go = ""), 620),
      setTimeout(() => (busy.current = false), 3400),
    ];
  };

  return (
    <h2
      ref={ref}
      data-reveal="mess"
      aria-label="Messy data in. Real app out."
      onPointerEnter={replay}
      onClick={replay}
      className="w-fit -rotate-2 font-anton text-[max(62px,min(12.2vw,calc(182*var(--u))))] uppercase leading-[.92] tracking-[-.01em] max-md:text-[13vw]"
    >
      <span aria-hidden="true" className="block whitespace-nowrap">
        {MESSY.map(({ char, style }, i) => (
          <span key={i} className="messy" style={style}>
            {char}
          </span>
        ))}
      </span>
      <span aria-hidden="true" className="relative block whitespace-nowrap">
        <span className="slot" />
        <span className="feed">
          <span>Real app out.</span>
        </span>
      </span>
    </h2>
  );
}
