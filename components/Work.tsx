"use client";

import { useRef, useState, type ComponentType, type PointerEvent as ReactPointerEvent } from "react";
import { flushSync } from "react-dom";
import { projects } from "@/data/projects";
import { prefersReducedMotion } from "@/lib/motion";
import { CompilerDemo, GradesDemo, HandwritingDemo, RatingsDemo, RolesDemo } from "./Demos";
import CutOut from "./CutOut";
import { FLYER_ART } from "./FlyerArt";

interface Look {
  Art: ComponentType;
  Demo: ComponentType;
  /** Size and tilt of the flyer in the wall of flyers. */
  flyer: string;
  height: string;
  paper: string;
  caption: string;
  tape: string;
  /** The project's index tab on the pile of notes. */
  ear: string;
}

const LOOKS: Record<string, Look> = {
  inkmimic: {
    Art: FLYER_ART.inkmimic,
    Demo: HandwritingDemo,
    flyer: "flex-[5_1_34%] max-md:basis-full -rotate-[1.6deg]",
    height: "h-[calc(320*var(--u))]",
    paper: "paper-white scrap-1",
    caption: "paper-black text-white",
    tape: "left-[34%] -rotate-[4deg]",
    ear: "bg-pink",
  },
  "urdu-compiler": {
    Art: FLYER_ART["urdu-compiler"],
    Demo: CompilerDemo,
    flyer: "mt-[calc(26*var(--u))] flex-[4_1_27%] max-md:basis-full rotate-[1.8deg]",
    height: "h-[calc(320*var(--u))]",
    paper: "paper-black scrap-2 text-white",
    caption: "paper-yellow text-ink",
    tape: "tape-pink left-[40%] rotate-3",
    ear: "bg-ink text-white",
  },
  "cgan-recommender": {
    Art: FLYER_ART["cgan-recommender"],
    Demo: RatingsDemo,
    flyer: "flex-[4_1_27%] max-md:basis-full -rotate-[.8deg]",
    height: "h-[calc(320*var(--u))]",
    paper: "paper-pink scrap-1",
    caption: "paper-white",
    tape: "left-[30%] -rotate-2",
    ear: "bg-[#d9d9d5]",
  },
  "retinal-cgan": {
    Art: FLYER_ART["retinal-cgan"],
    Demo: GradesDemo,
    flyer: "flex-[5_1_40%] max-md:basis-full rotate-[1.2deg]",
    height: "h-[calc(290*var(--u))]",
    paper: "paper-yellow scrap-2",
    caption: "paper-black text-white",
    tape: "tape-pink left-[44%] rotate-2",
    ear: "bg-yellow",
  },
  wanderlust: {
    Art: FLYER_ART.wanderlust,
    Demo: RolesDemo,
    flyer: "mt-[calc(14*var(--u))] flex-[5_1_40%] max-md:basis-full -rotate-[1.3deg]",
    height: "h-[calc(290*var(--u))]",
    paper: "paper-white scrap-1",
    caption: "paper-pink",
    tape: "left-[38%] -rotate-3",
    ear: "bg-pink",
  },
};

const COUNT = projects.length;

/** A wall of project flyers over a pile of notes, one per project, that you can leaf or swipe through. */
export default function Work() {
  const [open, setOpen] = useState(0);
  // Runs ahead of `open`, which only changes once the old note has left.
  const current = useRef(0);
  const pile = useRef<HTMLDivElement>(null);
  const note = useRef<HTMLDivElement>(null);
  const tossed = useRef<HTMLDivElement>(null);

  /** Tosses the top note off to the left (-1) or right (1), or slides an earlier one back on (0). */
  const turn = (to: number, side: -1 | 0 | 1 = -1, from = 0) => {
    if (to === current.current) return;
    current.current = to;
    const el = note.current!;
    if (prefersReducedMotion()) {
      el.style.translate = el.style.rotate = "";
      return setOpen(to);
    }
    const width = window.innerWidth;

    if (side === 0) {
      tossed.current!.replaceChildren();
      setOpen(to);
      el.animate(
        [
          { translate: `${-width * 1.1}px 30px`, rotate: "-14deg" },
          { translate: "0 0", rotate: "0deg" },
        ],
        { duration: 620, easing: "cubic-bezier(.2,.8,.2,1)" }
      );
      return;
    }

    // The old note flies off as a copy while the new one is filled in underneath it.
    const copy = el.cloneNode(true) as HTMLDivElement;
    copy.inert = true;
    copy.style.cssText = "position:absolute;inset:0 0 auto";
    const typed = el.querySelectorAll("input");
    copy.querySelectorAll("input").forEach((input, i) => (input.value = typed[i].value));
    el.style.visibility = "hidden";
    el.style.translate = el.style.rotate = "";
    tossed.current!.replaceChildren(copy);
    const flight = copy.animate(
      [
        { translate: `${from}px 0`, rotate: `${from / 60}deg` },
        { translate: `${from + width * 1.2 * side}px 30px`, rotate: `${from / 60 + side * 16}deg` },
      ],
      {
        duration: from ? 520 : 620,
        easing: from ? "cubic-bezier(.2,.5,.55,1)" : "cubic-bezier(.45,.05,.55,.95)",
        fill: "forwards",
      }
    );
    flight.onfinish = flight.oncancel = () => copy.remove();
    // Let the copy paint before the note beneath it changes.
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        flushSync(() => setOpen(current.current));
        el.style.visibility = "";
      })
    );
  };

  /** Drag the top note away; let go early and it drops back. */
  const lift = (down: ReactPointerEvent<HTMLDivElement>) => {
    if (down.button || (down.target as Element).closest("input, button, a, label")) return;
    const el = down.currentTarget;
    let dx = 0;
    let dragging = false;

    const move = (e: PointerEvent) => {
      if (e.pointerId !== down.pointerId) return;
      dx = e.clientX - down.clientX;
      if (!dragging && Math.abs(dx) > 8) {
        dragging = true;
        el.classList.add("held");
        el.setPointerCapture(e.pointerId);
      }
      if (!dragging) return;
      el.style.translate = `${dx}px 0`;
      el.style.rotate = `${dx / 60}deg`;
    };
    const release = (e: PointerEvent) => {
      if (e.pointerId !== down.pointerId) return;
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", release);
      if (!dragging) return;
      el.classList.remove("held");
      if (e.type === "pointerup" && Math.abs(dx) > Math.min(110, el.offsetWidth * 0.22)) {
        return turn((current.current + 1) % COUNT, dx > 0 ? 1 : -1, dx);
      }
      el.style.translate = el.style.rotate = "";
      if (prefersReducedMotion()) return;
      el.animate(
        [
          { translate: `${dx}px 0`, rotate: `${dx / 60}deg` },
          { translate: "0 0", rotate: "0deg" },
        ],
        { duration: 380, easing: "cubic-bezier(.2,1.25,.4,1)" }
      );
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", release);
  };

  const pick = (i: number) => {
    turn(i);
    window.scrollBy({
      top: pile.current!.getBoundingClientRect().top,
      behavior: prefersReducedMotion() ? "instant" : "smooth",
    });
  };

  return (
    <>
      <div className="pad page py-[calc(34*var(--u))]">
        <h2 aria-label="Work" className="mb-[calc(28*var(--u))] text-[max(64px,min(9vw,calc(100*var(--u))))]">
          <CutOut word="work" />
        </h2>
        <div className="flex flex-wrap items-start gap-x-[26px] gap-y-[calc(30*var(--u))]">
        {projects.map(({ id, title, tagline }, i) => {
          const { Art, flyer, height, paper, caption, tape } = LOOKS[id];
          return (
            <button
              key={id}
              type="button"
              data-reveal="flyer"
              aria-pressed={open === i}
              onClick={() => pick(i)}
              className={`flyer ${flyer}`}
            >
              <span className={`flex flex-col justify-between ${height} ${paper}`}>
                <Art />
                <span className={`block px-7 pb-[calc(18*var(--u))] pt-[calc(13*var(--u))] ${caption}`}>
                  <span className="name">{title}</span>
                  {tagline}
                </span>
              </span>
              <span aria-hidden="true" className={`tape -top-3.5 ${tape}`} />
            </button>
          );
        })}
        </div>
      </div>

      <div ref={pile} role="group" aria-label="Project notes" className="pad page relative py-[calc(30*var(--u))]">
        <div className="-mb-6 flex items-end gap-1.5 px-11 max-md:hidden">
          {projects.map(({ id, title }, i) => (
            <button
              key={id}
              type="button"
              aria-pressed={open === i}
              onClick={() => turn(i)}
              className={`ear ${open === i ? "bg-sheet" : LOOKS[id].ear}`}
            >
              {title}
            </button>
          ))}
        </div>
        <div className="relative">
          <div className="under under-1" aria-hidden="true">
            <div className="paper-pink torn-1" />
          </div>
          <div className="under under-2" aria-hidden="true">
            <div className="paper-yellow torn-2" />
          </div>
          <div className="under" aria-hidden="true">
            <div className="paper-white torn-3 sheet-pad">
              <span className="name name-big mt-[78px]">{projects[(open + 1) % COUNT].title}</span>
            </div>
          </div>
          <div ref={note} className="note" onPointerDown={lift}>
            <div className="paper-white torn-3 sheet-pad min-h-[calc(690*var(--u))] max-md:min-h-0">
              <div className="mb-[calc(24*var(--u))] flex flex-wrap items-center justify-between gap-x-6 gap-y-2.5 max-md:mb-[26px]">
                <p aria-live="polite">
                  Note {open + 1} of {COUNT}
                  <span className="max-md:hidden">. Swipe it off the pile.</span>
                </p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    className="dymo dymo-off"
                    onClick={() => turn((current.current + COUNT - 1) % COUNT, 0)}
                  >
                    BACK
                  </button>
                  <button type="button" className="dymo" onClick={() => turn((current.current + 1) % COUNT)}>
                    NEXT
                  </button>
                </div>
              </div>
              {/* All five stay mounted, so a demo keeps what you typed and replays when its note comes up. */}
              {projects.map(({ id, title, description, stack, link }, i) => {
                const { Demo } = LOOKS[id];
                return (
                  <div key={id} hidden={open !== i}>
                    <div className="two">
                      <div className="flex flex-col items-start gap-[18px]">
                        <h3 className="name name-big">{title}</h3>
                        <p>{description}</p>
                        <p>
                          <span className="bg-yellow px-1.5 pt-[3px]">{stack.join(", ")}</span>
                        </p>
                        <a className="dymo uppercase" href={link} target="_blank" rel="noopener">
                          {title} on GitHub
                        </a>
                      </div>
                      <Demo />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div ref={tossed} className="tossed" aria-hidden="true" />
        </div>
      </div>
    </>
  );
}
