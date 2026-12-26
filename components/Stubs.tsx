"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

const LINKS = [
  { label: "Email me", href: "mailto:kirshtalreja409@gmail.com" },
  { label: "GitHub", href: "https://github.com/kirshtalreja24" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/kirsh-talreja-194a77293/" },
  { label: "Instagram", href: "https://www.instagram.com/unplanned.pixels/" },
  { label: "Résumé (PDF)", href: "/assets/resume.pdf" },
];

/** Tear-off contact strips. A torn one drops away, and they all grow back shortly after. */
export default function Stubs() {
  const [torn, setTorn] = useState<string[]>([]);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  useEffect(() => () => clearTimeout(timer.current), []);

  const tear = (label: string) => {
    setTorn((now) => [...now, label]);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setTorn([]), 2600);
  };

  return (
    <div className="flex min-w-0 flex-[0_0_36%] flex-col border-l-[3px] border-dashed border-ink max-md:flex-none max-md:border-l-0 max-md:border-t-[3px]">
      {LINKS.map(({ label, href }, i) => (
        <a
          key={label}
          href={href}
          {...(!href.startsWith("mailto:") && { target: "_blank", rel: "noopener" })}
          onClick={() => tear(label)}
          className={`stub paper-yellow ${torn.includes(label) ? "torn-off" : ""}`}
          style={{ "--n": i } as CSSProperties}
        >
          <span>{label}</span>
        </a>
      ))}
    </div>
  );
}
