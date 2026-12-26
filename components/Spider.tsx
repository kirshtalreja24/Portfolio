"use client";

import { useEffect, useRef } from "react";
import { createLoop, prefersReducedMotion } from "@/lib/motion";

const LEGS = [
  "M27 33 14 38 9 54", "M33 33 46 38 51 54", "M26 31 9 30 1 42", "M34 31 51 30 59 42",
  "M26 29 11 21 2 26", "M34 29 49 21 58 26", "M27 27 16 12 8 5", "M33 27 44 12 52 5",
];

/**
 * Hangs in the right margin and walks its thread: it keeps pace with the scroll, visits
 * whichever [data-row] the cursor is on, and backs away when the cursor gets close.
 */
export default function Spider() {
  const layerRef = useRef<HTMLDivElement>(null);
  const threadRef = useRef<SVGPathElement>(null);
  const spiderRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const layer = layerRef.current!;
    const spider = spiderRef.current!;
    const s = { y: -60, vy: 0, dx: 0, vx: 0 };
    let mouse: { x: number; y: number } | null = null;
    let row: Element | null = null;

    const loop = createLoop(() => {
      const still = prefersReducedMotion();
      const box = layer.getBoundingClientRect();
      const wide = box.width >= 768;
      const x = box.width - (wide ? box.width * 0.061 : 29);
      const scale = wide ? Math.max(0.65, box.width / 1440) : 0.62;
      const first = Math.min(box.width * (wide ? 0.424 : 0.8), window.innerHeight * 0.7);
      const scrolled = -box.top;

      let goal = scrolled < 40 ? first : Math.max(first, scrolled + window.innerHeight * 0.52);
      if (row) {
        const r = row.getBoundingClientRect();
        goal = r.top + r.height / 2 - box.top - 30 * scale;
      }
      goal = Math.min(goal, box.height - 110);

      if (still) {
        Object.assign(s, { y: goal, vy: 0, dx: 0, vx: 0 });
      } else {
        if (mouse) {
          const ex = mouse.x - box.left - x;
          const ey = mouse.y - box.top - s.y - 20;
          if (Math.hypot(ex, ey) < 80) {
            goal -= 150;
            s.vx -= Math.sign(ex || 1) * 0.5;
          }
        }
        s.vy = (s.vy + (goal - s.y) * 0.013) * 0.86;
        s.y += s.vy;
        s.vx = (s.vx - s.dx * 0.02 + Math.max(-1, Math.min(1, s.vy * 0.012))) * 0.965;
        s.dx += s.vx;
      }

      threadRef.current?.setAttribute(
        "d",
        `M${x} 0Q${x - s.dx * 0.6} ${s.y * 0.6} ${x + s.dx} ${s.y + 6 * scale}`
      );
      spider.style.transform = `translate(${x + s.dx - 32}px, ${s.y}px) scale(${scale}) rotate(${-s.dx * 0.5}deg)`;
      spider.classList.toggle("walking", !still && Math.abs(s.vy) > 0.7);

      return (
        !still &&
        (Math.abs(s.vy) > 0.03 || Math.abs(goal - s.y) > 0.5 || Math.abs(s.vx) > 0.02 || Math.abs(s.dx) > 0.15)
      );
    });

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mouse = { x: e.clientX, y: e.clientY };
      row = e.target instanceof Element ? e.target.closest("[data-row]") : null;
      loop.wake();
    };
    const onLeave = () => {
      mouse = row = null;
      loop.wake();
    };
    // The page's height changes as projects open, which moves the lowest point it can reach.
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
    <div ref={layerRef} aria-hidden="true" className="pointer-events-none absolute inset-0 z-30">
      <svg className="absolute inset-0 h-full w-full">
        <path ref={threadRef} fill="none" stroke="currentColor" />
      </svg>
      <svg
        ref={spiderRef}
        viewBox="0 0 60 60"
        width="64"
        height="64"
        className="absolute left-0 top-0 origin-top overflow-visible"
        style={{ transform: "translateY(-100px)" }}
      >
        <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          {LEGS.map((d) => (
            <path key={d} d={d} className="leg" />
          ))}
        </g>
        <ellipse cx="30" cy="17" rx="8.5" ry="11.5" />
        <circle cx="30" cy="32" r="5.6" />
        <path d="M27 12H33L27 21H33Z" className="fill-widow" />
      </svg>
    </div>
  );
}
