"use client";

import { useState } from "react";
import { skillGroups } from "@/data/skills";

export default function Skills() {
  const [active, setActive] = useState(skillGroups[0].name);

  return (
    <dl>
      {skillGroups.map(({ name, advanced, proficient }) => (
        <div
          key={name}
          onPointerEnter={() => setActive(name)}
          className="grid pb-5 md:grid-cols-[25.6vw_1fr] md:items-baseline md:pb-[0.75vw]"
        >
          <dt
            className={`text-display font-medium tracking-[-0.045em] transition-colors duration-300 ${
              name === active ? "" : "md:text-ghost"
            }`}
          >
            {name}
          </dt>
          <dd className="font-light md:text-[clamp(1rem,1.18vw,1.3rem)]">
            {advanced.length > 0 && (
              <strong className="font-medium">
                {advanced.join(", ")}
                {proficient.length > 0 && ", "}
              </strong>
            )}
            {proficient.join(", ")}
          </dd>
        </div>
      ))}
    </dl>
  );
}
