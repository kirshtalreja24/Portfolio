"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion";

const FRAMES = 5;

/** Resolves from noise to a likeness when it scrolls into view, and again on hover. */
export default function Portrait({ className }: { className: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current!;
    let timer: ReturnType<typeof setInterval>;

    const resolve = () => {
      if (prefersReducedMotion()) return;
      clearInterval(timer);
      let frame = 0;
      const show = () => {
        el.style.backgroundPosition = `${(frame * 100) / (FRAMES - 1)}% 0`;
        if (++frame === FRAMES) clearInterval(timer);
      };
      timer = setInterval(show, 140);
      show();
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        resolve();
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    el.addEventListener("pointerenter", resolve);
    return () => {
      clearInterval(timer);
      observer.disconnect();
      el.removeEventListener("pointerenter", resolve);
    };
  }, []);

  return (
    <div
      ref={ref}
      role="img"
      aria-label="Kirsh in a dark suit, tie and glasses, drawn in small black dots"
      className={`aspect-[3/4] bg-[url(/assets/portrait-frames.png)] bg-[length:500%_100%] bg-[position:100%_0] [image-rendering:pixelated] ${className}`}
    />
  );
}
