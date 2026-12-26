"use client";

import { useEffect } from "react";
import { prefersReducedMotion } from "@/lib/motion";

/** Runs before first paint, so the page is photocopied in instead of flashing up first. */
const START = `if(!matchMedia("(prefers-reduced-motion: reduce)").matches)document.getElementById("top").dataset.load=""`;

/** Ends the arrival animation, and holds every [data-reveal] back until it scrolls into view. */
export default function Reveals() {
  useEffect(() => {
    const root = document.getElementById("top")!;
    const items = [...root.querySelectorAll<HTMLElement>("[data-reveal]")];
    const showAll = () => {
      delete root.dataset.load;
      items.forEach((el) => delete el.dataset.wait);
    };
    if (prefersReducedMotion()) return showAll();

    const arrived = setTimeout(() => delete root.dataset.load, 2500);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          (target as HTMLElement).dataset.go = "";
          observer.unobserve(target);
        }
      },
      { threshold: 0.2 }
    );
    const seen: Record<string, number> = {};
    for (const el of items) {
      const kind = el.dataset.reveal!;
      seen[kind] = (seen[kind] ?? -1) + 1;
      el.style.setProperty("--n", String(seen[kind]));
      el.dataset.wait = kind;
      observer.observe(el);
    }
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    motion.addEventListener("change", showAll);
    return () => {
      clearTimeout(arrived);
      observer.disconnect();
      motion.removeEventListener("change", showAll);
    };
  }, []);

  return <script dangerouslySetInnerHTML={{ __html: START }} />;
}
