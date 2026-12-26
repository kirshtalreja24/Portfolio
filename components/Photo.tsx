"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/motion";
import { STAR } from "@/lib/zine";

/** Each press of the shutter prints the photo with the next misregistration. */
const PRINTS = [
  "drop-shadow(-11px 5px 0 #ff3b8d)",
  "drop-shadow(12px 4px 0 #f3fb3c)",
  "drop-shadow(-9px 4px 0 #f3fb3c) drop-shadow(9px 3px 0 #ff3b8d)",
  "none",
];

/** The cut-out mirror selfie. Tapping the phone takes another one. */
export default function Photo() {
  const flash = useRef<SVGSVGElement>(null);
  const photo = useRef<HTMLImageElement>(null);
  const scrap = useRef<HTMLDivElement>(null);
  const [shots, setShots] = useState(0);

  const snap = useCallback(() => {
    setShots((n) => n + 1);
    if (prefersReducedMotion()) return;
    flash.current?.animate(
      [
        { opacity: 1, scale: 0.2, rotate: "-20deg" },
        { opacity: 1, scale: 1.1, rotate: "6deg", offset: 0.35 },
        { opacity: 1, scale: 0.8, rotate: "18deg", offset: 0.8 },
        { opacity: 0, scale: 0.3, rotate: "30deg" },
      ],
      { duration: 460, easing: "ease-out" }
    );
    photo.current?.animate(
      [
        { translate: "0 0" },
        { translate: "9px -5px", rotate: "0.8deg" },
        { translate: "-6px 3px", rotate: "-0.5deg" },
        { translate: "0 0" },
      ],
      { duration: 420, delay: 120, easing: "ease-in-out" }
    );
    scrap.current?.animate([{ rotate: "0deg" }, { rotate: "4deg" }, { rotate: "-2deg" }, { rotate: "0deg" }], {
      duration: 480,
      delay: 120,
      easing: "ease-in-out",
    });
  }, []);

  // The first picture is taken once the page has been photocopied in.
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const timer = setTimeout(snap, 1750);
    return () => clearTimeout(timer);
  }, [snap]);

  return (
    <>
      <div
        ref={scrap}
        aria-hidden="true"
        className="photo-scrap paper-pink scrap-1 absolute left-[58%] top-[calc(190*var(--u))] h-[calc(100%-330*var(--u))] w-[31%] -rotate-[5deg] max-md:left-[16%] max-md:top-[330px] max-md:h-[calc(100%-370px)] max-md:w-[74%]"
      />
      <div className="absolute bottom-0 right-[12.5%] w-[min(39.6vw,calc(570*var(--u)))] max-md:inset-x-0 max-md:mx-auto max-md:w-[min(400px,calc((100svh-225px)*0.667))]">
        {/* eslint-disable-next-line @next/next/no-img-element -- already a sized webp; next/image would re-encode the halftone */}
        <img
          ref={photo}
          src="/assets/zine/kirsh.webp"
          alt="Photocopied cut-out of Kirsh taking a mirror selfie, in glasses and a black shirt with the sleeves rolled up"
          width={1116}
          height={1674}
          className="photo block h-auto w-full"
          style={{ filter: shots ? PRINTS[(shots - 1) % PRINTS.length] : "none" }}
        />
        <svg
          ref={flash}
          viewBox="0 0 100 100"
          aria-hidden="true"
          className="pointer-events-none absolute left-[66%] top-[14.5%] -ml-[150px] -mt-[150px] h-[300px] w-[300px] opacity-0"
        >
          <path d={STAR} fill="#f3fb3c" stroke="#0e0e0e" strokeWidth="1.2" />
          <path d={STAR} fill="#fff" transform="translate(50 50) rotate(9) scale(.68) translate(-50 -50)" />
        </svg>
        <button
          type="button"
          aria-label="Take another photo"
          onClick={snap}
          className="absolute left-[52%] top-[10%] h-[23%] w-[21%]"
        />
      </div>
    </>
  );
}
