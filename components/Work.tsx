"use client";

import { Fragment, useEffect, useRef, useState, type ComponentType } from "react";
import { projects } from "@/data/projects";
import { prefersReducedMotion } from "@/lib/motion";
import { CompilerDemo, GradesDemo, HandwritingDemo, RatingsDemo, RolesDemo } from "./Demos";
import Rule from "./Rule";

const DEMOS: Record<string, ComponentType<{ run: number }>> = {
  inkmimic: HandwritingDemo,
  "urdu-compiler": CompilerDemo,
  "cgan-recommender": RatingsDemo,
  "retinal-cgan": GradesDemo,
  wanderlust: RolesDemo,
};

/**
 * Glides `row` to a comfortable spot while the rows around it open and close, so the project
 * you clicked never slides out from under you. Returns a cancel function.
 */
function keepInView(row: HTMLElement, opening: boolean) {
  const from = row.getBoundingClientRect().top;
  const panel = row.closest("article")!.querySelector<HTMLElement>("[data-panel] > div")!;
  const room = window.innerHeight - row.offsetHeight - panel.scrollHeight - 24;
  const to = Math.max(16, opening ? Math.max(Math.min(from, 72), Math.min(from, room)) : from);
  const start = performance.now();
  let frame = requestAnimationFrame(function step(now) {
    const k = prefersReducedMotion() ? 1 : Math.min(1, Math.max(0, now - start) / 700);
    const target = from + (to - from) * (1 - Math.pow(1 - k, 3));
    const off = row.getBoundingClientRect().top - target;
    if (Math.abs(off) > 0.5) window.scrollBy({ top: off, behavior: "instant" });
    if (now - start < 900) frame = requestAnimationFrame(step);
  });
  return () => cancelAnimationFrame(frame);
}

export default function Work() {
  const [openId, setOpenId] = useState<string | null>(null);
  const [run, setRun] = useState(0);
  const cancelGlide = useRef(() => {});

  const show = (id: string, opening: boolean) => {
    const row = document.getElementById(id)?.querySelector<HTMLElement>("[data-row]");
    if (!row) return;
    cancelGlide.current();
    cancelGlide.current = keepInView(row, opening);
    setOpenId(opening ? id : null);
    if (opening) setRun((r) => r + 1);
  };

  useEffect(() => {
    // The figures under the hero link to #<project id>.
    const onClick = (e: MouseEvent) => {
      const link = e.target instanceof Element && e.target.closest<HTMLAnchorElement>("a[data-project]");
      if (!link || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      const id = link.hash.slice(1);
      show(id, true);
      document.getElementById(id)?.querySelector<HTMLElement>("[data-row]")?.focus({ preventScroll: true });
    };
    const release = () => cancelGlide.current();
    const linked = window.location.hash.slice(1);
    if (projects.some((p) => p.id === linked)) show(linked, true);

    document.addEventListener("click", onClick);
    for (const type of ["wheel", "touchmove", "keydown"]) window.addEventListener(type, release, { passive: true });
    return () => {
      release();
      document.removeEventListener("click", onClick);
      for (const type of ["wheel", "touchmove", "keydown"]) window.removeEventListener(type, release);
    };
  }, []);

  return (
    <div className="project-list">
      <Rule />
      {projects.map((project, i) => {
        const open = project.id === openId;
        const Demo = DEMOS[project.id];
        return (
          <Fragment key={project.id}>
            <article id={project.id} data-open={open} className="group">
              <h3>
                <button
                  type="button"
                  data-row
                  aria-expanded={open}
                  aria-controls={`${project.id}-panel`}
                  onClick={() => show(project.id, !open)}
                  className={`flex w-full items-baseline gap-x-[1.35vw] pb-4 pt-5 text-left md:pb-[1.4vw] ${
                    i ? "md:pt-[2.45vw]" : "md:pt-[1.15vw]"
                  }`}
                >
                  <span className="project-title mr-auto text-display font-medium tracking-[-0.035em]">
                    {project.title}
                  </span>
                  <span className="hidden text-soft sm:inline">{project.kind}</span>
                  <svg
                    viewBox="0 0 18 18"
                    aria-hidden="true"
                    className="ml-3 w-[1.125rem] shrink-0 self-center transition-transform duration-500 ease-settle group-data-[open=true]:rotate-45"
                    stroke="currentColor"
                    strokeWidth="1.4"
                  >
                    <path d="M9 0V18M0 9H18" />
                  </svg>
                </button>
              </h3>
              <div id={`${project.id}-panel`} data-panel className="panel">
                <div className="min-h-0 overflow-hidden">
                  <div className="grid gap-x-[5vw] gap-y-10 px-1 pb-16 pt-4 md:grid-cols-[5fr_6fr] md:pb-[6vw]">
                    <div>
                      <p>{project.description}</p>
                      <p className="mt-5 text-soft">{project.stack.join(", ")}</p>
                      <a href={project.link} className="link mt-5 inline-block py-2">
                        {project.title} on GitHub
                      </a>
                    </div>
                    <Demo run={run} />
                  </div>
                </div>
              </div>
            </article>
            <Rule />
          </Fragment>
        );
      })}
    </div>
  );
}
