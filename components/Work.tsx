"use client";

import { useEffect } from "react";
import { projects } from "@/data/projects";

/** Opens the project named by the URL hash, so the figures above can link straight into a row. */
function openFromHash() {
  const target = document.getElementById(window.location.hash.slice(1));
  if (target instanceof HTMLDetailsElement) target.open = true;
}

export default function Work() {
  useEffect(() => {
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

  return (
    <div className="border-t border-ink">
      {projects.map((project) => (
        <details key={project.id} id={project.id} className="group scroll-mt-6 border-b border-ink">
          <summary
            // Re-clicking a figure whose hash is already set fires no hashchange, so drop it on close.
            onClick={() => window.location.hash && history.replaceState(null, "", window.location.pathname)}
            className="flex items-baseline gap-x-[1.35vw] pb-3 pt-4 md:pb-[1.4vw] md:pt-[2.45vw] md:group-first:pt-[1.15vw]"
          >
            <h3 className="mr-auto text-display font-medium tracking-[-0.035em] transition-transform duration-300 ease-out group-hover:translate-x-2">
              {project.title}
            </h3>
            <span className="hidden text-soft sm:inline">{project.kind}</span>
            <svg
              viewBox="0 0 18 18"
              aria-hidden="true"
              className="ml-3 w-[1.125rem] shrink-0 self-center transition-transform duration-300 group-open:rotate-45"
              stroke="currentColor"
              strokeWidth="1.4"
            >
              <path d="M9 0V18M0 9H18" />
            </svg>
          </summary>
          <div className="grid gap-x-10 gap-y-5 pb-8 pt-2 md:grid-cols-[1.4fr_1fr]">
            <p className="max-w-[60ch]">{project.description}</p>
            <div>
              <p className="text-soft">{project.stack.join(", ")}</p>
              <a href={project.link} className="link mt-4 inline-block">
                {project.title} on GitHub
              </a>
            </div>
          </div>
        </details>
      ))}
    </div>
  );
}
