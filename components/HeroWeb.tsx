"use client";

import { useEffect, useRef } from "react";
import { createLoop, prefersReducedMotion } from "@/lib/motion";
import { HERO_BOX, drawWeb, heroWeb } from "@/lib/web";

const AT_REST = drawWeb(heroWeb());

/** The hero cobweb. Its threads lean towards the cursor and spring back. */
export default function HeroWeb({ className }: { className: string }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const svg = svgRef.current!;
    const web = heroWeb();
    let mouse: { x: number; y: number } | null = null;

    const loop = createLoop(() => {
      const box = svg.getBoundingClientRect();
      const scale = HERO_BOX.width / box.width;
      const mx = mouse ? (mouse.x - box.left) * scale : -9999;
      const my = mouse ? (mouse.y - box.top) * scale : -9999;
      let moving = false;
      for (const { nodes } of web.rays) {
        for (const n of nodes) {
          const dx = mx - n.x;
          const dy = my - n.y;
          const pull = Math.exp(-(dx * dx + dy * dy) / 15000) * 0.5;
          n.vx = (n.vx + (dx * pull - n.ox) * 0.09) * 0.82;
          n.vy = (n.vy + (dy * pull - n.oy) * 0.09) * 0.82;
          n.ox += n.vx;
          n.oy += n.vy;
          if (Math.abs(n.vx) + Math.abs(n.vy) > 0.03) moving = true;
        }
      }
      if (moving) pathRef.current?.setAttribute("d", drawWeb(web));
      return moving;
    });

    const onMove = (e: PointerEvent) => {
      if (prefersReducedMotion() || svg.getBoundingClientRect().bottom < 0) return;
      // A finger leaves no cursor behind to lean towards.
      mouse = e.pointerType === "mouse" ? { x: e.clientX, y: e.clientY } : null;
      loop.wake();
    };
    const onLeave = () => {
      mouse = null;
      loop.wake();
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      loop.stop();
    };
  }, []);

  return (
    <svg ref={svgRef} viewBox={`0 0 ${HERO_BOX.width} ${HERO_BOX.height}`} className={className} aria-hidden="true">
      <path ref={pathRef} d={AT_REST} fill="none" stroke="currentColor" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
