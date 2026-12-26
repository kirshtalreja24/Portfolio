"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { HANDS, handwrite } from "@/lib/handwriting";
import { prefersReducedMotion } from "@/lib/motion";
import { seeded } from "@/lib/zine";

/** The picture on each project's flyer, keyed by project id. */

const SIGNATURE = handwrite("Kirsh", HANDS[0]);

function Signature() {
  return (
    <svg aria-hidden="true" viewBox="0 0 280 190" className="min-h-0 w-full flex-1">
      {/* Printed twice, slightly out of register. */}
      {[
        { offset: "translate(16 22)", color: "#0e0e0e", width: 7 },
        { offset: "translate(13 19)", color: "#ff3b8d", width: 3.4 },
      ].map(({ offset, color, width }) => (
        <g
          key={color}
          transform={offset}
          fill="none"
          stroke={color}
          strokeWidth={width}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {SIGNATURE.map((d, i) => (
            <path key={i} d={d} pathLength={1} className="pen" style={{ "--i": i } as CSSProperties} />
          ))}
        </g>
      ))}
    </svg>
  );
}

function Keywords() {
  const delay = (d: string) => ({ "--d": d }) as CSSProperties;
  return (
    <span aria-hidden="true" className="block px-5 pt-[calc(20*var(--u))]">
      <span className="hop block font-blackletter text-[calc(66*var(--u))] font-bold leading-none" style={delay("0s")}>
        Agar
      </span>
      <span className="hop block font-slab text-[calc(46*var(--u))] leading-[1.05] text-yellow" style={delay("0.12s")}>
        JabTak
      </span>
      <span
        className="hop inline-block -rotate-3 bg-pink px-3 py-[calc(5*var(--u))] font-marker text-[calc(50*var(--u))] leading-none text-ink"
        style={delay("0.24s")}
      >
        Dikhao!
      </span>
    </span>
  );
}

function Dots() {
  return (
    <svg aria-hidden="true" viewBox="0 0 280 210" preserveAspectRatio="xMidYMid slice" className="min-h-0 w-full flex-1">
      <g className="dots">
        {Array.from({ length: 80 }, (_, i) => (
          <circle
            key={i}
            cx={14 + (i % 10) * 28}
            cy={14 + Math.floor(i / 10) * 27}
            r={(3 + 2.4 * Math.floor(seeded(i + 500) * 5)).toFixed(1)}
            fill={seeded(i) < 0.72 ? "#0e0e0e" : "#fff"}
          />
        ))}
      </g>
    </svg>
  );
}

const EYE = "M30 112 L130 44 L240 24 L352 46 L450 112 L350 178 L240 200 L128 176 Z";
const IRIS = Array.from({ length: 34 }, (_, i) => {
  const a = (i / 34) * Math.PI * 2 + seeded(i) * 0.1;
  const at = (r: number) => `${(240 + Math.cos(a) * r).toFixed(1)} ${(112 + Math.sin(a) * r).toFixed(1)}`;
  return `M${at(34)}L${at(46 + seeded(i + 9) * 28)}`;
}).join("");

/** Watches the cursor. */
function Eye() {
  const iris = useRef<SVGGElement>(null);

  useEffect(() => {
    const look = (e: PointerEvent) => {
      if (prefersReducedMotion()) return;
      const box = iris.current!.ownerSVGElement!.getBoundingClientRect();
      const toward = (d: number) => Math.max(-1, Math.min(1, d / 420));
      const x = toward(e.clientX - box.left - box.width / 2) * 60;
      const y = toward(e.clientY - box.top - box.height / 2) * 12;
      iris.current!.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px)`;
    };
    window.addEventListener("pointermove", look, { passive: true });
    return () => window.removeEventListener("pointermove", look);
  }, []);

  return (
    <svg aria-hidden="true" viewBox="0 0 480 220" className="min-h-0 w-full flex-1">
      <g className="eyelid">
        <clipPath id="eye">
          <path d={EYE} />
        </clipPath>
        <path d={EYE} fill="#fbfbf9" />
        <g clipPath="url(#eye)">
          <g ref={iris} className="transition-transform duration-200 ease-out">
            <circle cx="240" cy="112" r="78" fill="#ff3b8d" stroke="#0e0e0e" strokeWidth="6" />
            <path d={IRIS} stroke="#0e0e0e" strokeWidth="3" />
            <circle cx="240" cy="112" r="31" fill="#0e0e0e" />
            <path d="M226 98 L238 92" stroke="#fff" strokeWidth="7" />
          </g>
        </g>
        <path d={EYE} fill="none" stroke="#0e0e0e" strokeWidth="7" />
      </g>
    </svg>
  );
}

function Permissions() {
  return (
    <span aria-hidden="true" className="block px-7 pt-[calc(22*var(--u))] font-anton text-[max(52px,min(6.2vw,calc(80*var(--u))))] leading-[1.04]">
      VIEW
      <br />
      <span className="strike">EDIT DELETE</span>
    </span>
  );
}

export const FLYER_ART = {
  inkmimic: Signature,
  "urdu-compiler": Keywords,
  "cgan-recommender": Dots,
  "retinal-cgan": Eye,
  wanderlust: Permissions,
};
