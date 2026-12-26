"use client";

import { useEffect, useRef } from "react";
import { createLoop, prefersReducedMotion } from "@/lib/motion";

const FLAT = "M0 20.5H4000";

/** A dividing line that twangs like a plucked thread when the cursor crosses it. */
export default function Rule() {
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const svg = svgRef.current!;
    const path = pathRef.current!;
    let lastY: number | null = null;
    let pluck = 0;
    let at = 0;
    let t = 0;

    const loop = createLoop(() => {
      t += 1;
      if (t > 110) {
        path.setAttribute("d", FLAT);
        return false;
      }
      const width = svg.clientWidth;
      const y = 20.5 + pluck * Math.exp(-t * 0.045) * Math.cos(t * 0.62);
      path.setAttribute("d", `M0 20.5Q${at * 0.6} 20.5 ${at} ${y}Q${at + (width - at) * 0.4} 20.5 ${width} 20.5`);
      return true;
    });

    const onMove = (e: PointerEvent) => {
      const from = lastY;
      lastY = e.clientY;
      if (from === null || from === e.clientY || e.pointerType !== "mouse" || prefersReducedMotion()) return;
      const box = svg.getBoundingClientRect();
      const y = box.top + 20;
      if (e.clientX <= box.left || e.clientX >= box.right || (from - y) * (e.clientY - y) > 0) return;
      pluck = Math.max(-17, Math.min(17, (e.clientY - from) * 1.3));
      at = e.clientX - box.left;
      t = 0;
      loop.wake();
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      loop.stop();
    };
  }, []);

  return (
    <svg ref={svgRef} aria-hidden="true" className="pointer-events-none relative -my-5 block h-10 w-full overflow-hidden">
      <path ref={pathRef} d={FLAT} fill="none" stroke="currentColor" />
    </svg>
  );
}
