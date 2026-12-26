"use client";

import { useEffect, useRef } from "react";
import { createLoop, prefersReducedMotion } from "@/lib/motion";

/** Each leg is an open safety pin: the wire, then its clasp. Mirrored for the other side. */
export const PINS = [
  ["M70 62 L96 74 a4.5 4.5 0 1 0 5 -6 L104 104", "M103 106 L105 113"],
  ["M72 56 L104 52 a4.5 4.5 0 1 0 3 -7 L118 80", "M118 82 L120 89"],
  ["M74 46 L100 30 a4.5 4.5 0 1 0 -1 -8 L119 34", "M120 35 L125 40"],
  ["M70 34 L86 12 a4.5 4.5 0 1 0 -5 -6 L104 0", "M105 0 L112 -3"],
];

/** Hangs in the right margin, keeps pace with the scroll, and backs away when the cursor gets close. */
export default function Spider() {
  const layerRef = useRef<HTMLDivElement>(null);
  const threadRef = useRef<HTMLDivElement>(null);
  const spiderRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const layer = layerRef.current!;
    const s = { y: -140, vy: 0, dx: 0, vx: 0 };
    let mouse: { x: number; y: number } | null = null;
    let ticks = 0;

    const loop = createLoop(() => {
      const still = prefersReducedMotion();
      const box = layer.getBoundingClientRect();
      const narrow = box.width <= 900;
      const scale = narrow ? 0.46 : 1;
      const x = box.width - (narrow ? 25 : 74);
      const first = narrow ? 250 : 560;
      const scrolled = -box.top;
      let goal = scrolled < 40 ? first : Math.max(first, scrolled + window.innerHeight * 0.5);
      goal = Math.min(goal, box.height - 190);

      if (still) {
        Object.assign(s, { y: goal, vy: 0, dx: 0, vx: 0 });
      } else {
        if (mouse) {
          const ex = mouse.x - box.left - x;
          if (Math.hypot(ex, mouse.y - box.top - s.y - 40) < 90) {
            goal -= 170;
            s.vx -= Math.sign(ex || 1) * 0.5;
          }
        }
        s.vy = (s.vy + (goal - s.y) * 0.013) * 0.86;
        s.y += s.vy;
        s.vx = (s.vx - s.dx * 0.02 + Math.max(-1, Math.min(1, s.vy * 0.012))) * 0.965;
        s.dx += s.vx;
      }

      const drop = s.y + 20 * scale;
      const wiggle = Math.sin(ticks++ * 0.38) * Math.min(4, Math.abs(s.vy));
      threadRef.current!.style.transform = `translate(${x}px, 0) rotate(${-Math.atan2(s.dx, drop)}rad) scaleY(${
        Math.hypot(s.dx, drop) / 1000
      })`;
      spiderRef.current!.style.transform = `translate(${x + s.dx - 56}px, ${s.y}px) scale(${scale}) rotate(${
        -s.dx * 0.6 + wiggle
      }deg)`;

      return (
        !still &&
        (Math.abs(s.vy) > 0.03 || Math.abs(goal - s.y) > 0.5 || Math.abs(s.vx) > 0.02 || Math.abs(s.dx) > 0.15)
      );
    });

    const onMove = (e: PointerEvent) => {
      mouse = { x: e.clientX, y: e.clientY };
      loop.wake();
    };
    const onLeave = () => {
      mouse = null;
      loop.wake();
    };
    // The page's height changes with the open note, which moves the lowest point it can reach.
    const resize = new ResizeObserver(loop.wake);
    resize.observe(layer);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", loop.wake, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      resize.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", loop.wake);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      loop.stop();
    };
  }, []);

  return (
    <div ref={layerRef} aria-hidden="true" className="pointer-events-none absolute inset-0 z-[6]">
      <div
        ref={threadRef}
        className="absolute -left-[2.5px] top-0 h-[1000px] w-[5px] origin-top bg-[linear-gradient(90deg,#0e0e0e_1.5px,#fff_1.5px_3.5px,#0e0e0e_3.5px)]"
        style={{ transform: "scaleY(0)" }}
      />
      <svg
        ref={spiderRef}
        viewBox="0 0 120 120"
        width="112"
        height="112"
        className="absolute left-0 top-0 origin-top overflow-visible"
        style={{ transform: "translateY(-160px)" }}
      >
        {["", "translate(120 0) scale(-1 1)"].map((side) => (
          <g key={side} transform={side || undefined} fill="none" strokeLinecap="round" strokeLinejoin="round">
            {PINS.map(([wire, clasp]) => (
              <g key={wire}>
                <path d={wire} stroke="#0e0e0e" strokeWidth="6.4" />
                <path d={wire} stroke="#fff" strokeWidth="2.6" />
                <path d={clasp} stroke="#0e0e0e" strokeWidth="10" />
                <path d={clasp} stroke="#ff3b8d" strokeWidth="5" />
              </g>
            ))}
          </g>
        ))}
        <g fill="#0e0e0e" stroke="#fff" strokeWidth="3">
          <path d="M60 18 L73 23 L80 36 L77 50 L68 58 L52 58 L43 50 L40 36 L47 23 Z" />
          <path d="M60 56 L70 61 L71 71 L60 78 L49 71 L50 61 Z" />
        </g>
        <path d="M50 31 L70 45 M70 31 L50 45" stroke="#ff3b8d" strokeWidth="5" />
        <circle cx="56" cy="69" r="2" fill="#fff" />
        <circle cx="64" cy="69" r="2" fill="#fff" />
      </svg>
    </div>
  );
}
