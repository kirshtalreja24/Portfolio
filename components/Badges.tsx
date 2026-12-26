"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { skillGroups } from "@/data/skills";
import { createLoop, prefersReducedMotion } from "@/lib/motion";
import { seeded } from "@/lib/zine";

const COLORS: Record<string, string> = {
  AI: "#ff3b8d",
  "Web and mobile": "#f3fb3c",
  Languages: "#fff",
  Data: "#b9b9b5",
  Tools: "#ff8a3b",
};

/** `size` evens out how big each typeface looks. */
const FACES = [
  { font: "var(--font-anton)", size: 1.12 },
  { font: "var(--font-slab)", size: 0.84 },
  { font: "var(--font-marker)", size: 0.9 },
  { font: "var(--font-abril)", size: 1 },
  { font: "var(--font-bowlby)", size: 0.74 },
];

const BADGES = skillGroups
  .flatMap(({ name: group, advanced, proficient }) => [
    ...advanced.map((name) => ({ name, group, big: true })),
    ...proficient.map((name) => ({ name, group, big: false })),
  ])
  .map(({ name, group, big }, i) => {
    // "PostgreSQL" only fits its small badge in the narrowest face.
    const face = FACES[name === "PostgreSQL" ? 0 : (i * 3) % 5];
    const longest = Math.max(...name.split(" ").map((word) => word.length));
    return {
      name,
      big,
      style: {
        "--tx": `${((seeded(i + 31) - 0.5) * 260).toFixed(1)}px`,
        backgroundColor: COLORS[group],
        transform: `rotate(${((seeded(i + 77) - 0.5) * 22).toFixed(1)}deg)`,
        marginTop: `${((seeded(i + 5) - 0.5) * 34).toFixed(1)}px`,
        fontFamily: face.font,
        fontSize: `calc(var(--d) * ${(Math.min(0.27, 1.28 / longest) * face.size).toFixed(4)})`,
      } as CSSProperties,
    };
  });

export function BadgeKey() {
  return (
    <div className="flex flex-col gap-2.5">
      <p>Big: I&apos;d bet a deadline on it. Small: I get by.</p>
      <div className="flex flex-wrap gap-x-5 gap-y-1.5">
        {skillGroups.map(({ name }) => (
          <span key={name} className="flex items-center gap-2">
            <span aria-hidden="true" className="h-4 w-4 rounded-full" style={{ background: COLORS[name] }} />
            {name}
          </span>
        ))}
      </div>
    </div>
  );
}

/** Pin badges that roll away from the cursor and drift back. */
export default function Badges() {
  const ref = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const list = ref.current!;
    const badges = [...list.children].map((el) => ({ el: el as HTMLElement, x: 0, y: 0, vx: 0, vy: 0 }));
    let mouse: { x: number; y: number } | null = null;

    const loop = createLoop(() => {
      const box = list.getBoundingClientRect();
      let live = false;
      for (const b of badges) {
        if (mouse) {
          const r = b.el.offsetWidth / 2;
          const dx = box.left + b.el.offsetLeft + r + b.x - mouse.x;
          const dy = box.top + b.el.offsetTop + r + b.y - mouse.y;
          const distance = Math.hypot(dx, dy) || 1;
          const push = Math.max(0, r + 34 - distance) * 0.055;
          b.vx += (dx / distance) * push;
          b.vy += (dy / distance) * push;
        }
        b.vx = (b.vx - b.x * 0.022) * 0.84;
        b.vy = (b.vy - b.y * 0.022) * 0.84;
        b.x += b.vx;
        b.y += b.vy;
        if (Math.abs(b.vx) + Math.abs(b.vy) > 0.04 || Math.abs(b.x) + Math.abs(b.y) > 0.6) live = true;
      }
      for (const b of badges) {
        if (!live) b.x = b.y = b.vx = b.vy = 0;
        b.el.style.translate = live ? `${b.x.toFixed(2)}px ${b.y.toFixed(2)}px` : "";
      }
      return live;
    });

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || prefersReducedMotion()) return;
      const box = list.getBoundingClientRect();
      const near =
        e.clientX > box.left - 160 && e.clientX < box.right + 160 && e.clientY > box.top - 160 && e.clientY < box.bottom + 160;
      if (!near && !mouse) return;
      mouse = near ? { x: e.clientX, y: e.clientY } : null;
      loop.wake();
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      loop.stop();
    };
  }, []);

  return (
    <ul ref={ref} className="relative mt-[60px] flex flex-wrap items-center gap-x-5 gap-y-[18px]">
      {BADGES.map(({ name, big, style }) => (
        <li key={name} data-reveal="badge" className={`badge ${big ? "badge-big" : ""}`} style={style}>
          {name}
        </li>
      ))}
    </ul>
  );
}
