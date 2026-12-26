"use client";

import { useState, type ReactNode } from "react";
import { compile, type Program } from "@/lib/compiler";
import { HANDS, PAGE, handwrite } from "@/lib/handwriting";
import { seeded } from "@/lib/zine";

/** One small working sketch per project. */

function Choices({ names, picked, onPick }: { names: string[]; picked: number; onPick: (i: number) => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {names.map((name, i) => (
        <button
          key={name}
          type="button"
          className={`dymo ${i === picked ? "" : "dymo-off"}`}
          aria-pressed={i === picked}
          onClick={() => onPick(i)}
        >
          {name}
        </button>
      ))}
    </div>
  );
}

const Note = ({ children }: { children: ReactNode }) => <p className="text-[15px]">{children}</p>;

export function HandwritingDemo() {
  const [text, setText] = useState("Hello, this is Kirsh");
  const [hand, setHand] = useState(2);
  // Strokes already on the page when typing: only the new ones wait their turn to be drawn.
  const [written, setWritten] = useState(0);
  const strokes = handwrite(text, HANDS[hand]);

  return (
    <div className="flex min-w-0 flex-col gap-3.5">
      <label className="block">
        Type something
        <input
          type="text"
          maxLength={52}
          value={text}
          onChange={(e) => {
            setWritten(strokes.length);
            setText(e.target.value);
          }}
          className="field"
        />
      </label>
      <svg role="img" aria-label={`Handwritten: ${text}`} viewBox={`0 0 ${PAGE.width} ${PAGE.height}`} className="w-full md:max-h-[calc(310*var(--u))]">
        <g fill="none" stroke="currentColor" strokeWidth={HANDS[hand].pen} strokeLinecap="round" strokeLinejoin="round">
          {strokes.map((d, i) => (
            <path
              key={`${hand}-${i}`}
              d={d}
              pathLength={1}
              className="ink"
              style={{ animationDelay: `${(Math.max(0, i - written) * 0.075).toFixed(3)}s` }}
            />
          ))}
        </g>
      </svg>
      <Choices
        names={HANDS.map((h) => h.name)}
        picked={hand}
        onPick={(i) => {
          setWritten(0);
          setHand(i);
        }}
      />
      <Note>A sketch, drawn in your browser. The real model copies your hand instead of these three.</Note>
    </div>
  );
}

const STAGES = [
  { name: "Tokens", says: "It splits your line into labelled pieces." },
  { name: "Tree", says: "It works out the order: the lowest branches run first." },
  { name: "Steps", says: "It breaks the sum into one small step at a time." },
  { name: "Optimised", says: "It works out what it can before the program runs, shown in pink." },
  { name: "Output", says: "It runs the program." },
];

const GLYPH: Record<string, string> = { "*": "×", "-": "−" };

function Tree({ program, source }: { program: Program; source: string }) {
  const { nodes, links, leaves, depth } = program;
  const x = (n: { x: number }) => (leaves < 2 ? 280 : 40 + n.x * (480 / (leaves - 1)));
  const y = (n: { depth: number }) => 26 + n.depth * (depth ? Math.min(74, 218 / depth) : 0);
  return (
    <svg role="img" aria-label={`Syntax tree for ${source}`} viewBox="0 0 560 270" className="w-full md:max-h-[calc(240*var(--u))]">
      {links.map(([a, b], i) => (
        <path
          key={i}
          d={`M${x(a)} ${y(a)}Q${(x(a) + x(b)) / 2} ${(y(a) + y(b)) / 2 + 9} ${x(b)} ${y(b)}`}
          pathLength={1}
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          className="ink"
          style={{ animationDelay: `${(i * 0.07).toFixed(2)}s` }}
        />
      ))}
      {nodes.map((n, i) => (
        <g key={i} textAnchor="middle" className={n.operator ? "fill-magenta" : "fill-black"}>
          <circle cx={x(n)} cy={y(n)} r={n.operator ? 15 : 9 + n.text.length * 5} className="fill-sheet" />
          <text x={x(n)} y={y(n) + 8} fontSize={n.operator ? 30 : 23}>
            {GLYPH[n.text] ?? n.text}
          </text>
        </g>
      ))}
    </svg>
  );
}

function Stage({ program, stage, source }: { program: Program; stage: number; source: string }) {
  if (stage === 0) {
    return (
      <ul className="flex flex-wrap gap-x-[26px] gap-y-5">
        {program.tokens.map((token, i) => (
          <li key={i}>
            <span className="block font-anton text-[34px] leading-[1.2]">{token.text}</span>
            <span className="block text-sm">{token.kind}</span>
          </li>
        ))}
      </ul>
    );
  }
  if (stage === 1) return <Tree program={program} source={source} />;
  if (stage === 4) {
    return (
      <p className="font-anton text-[max(90px,min(12vw,calc(170*var(--u))))] leading-none [overflow-wrap:anywhere]">
        {program.output}
      </p>
    );
  }
  const lines = stage === 3 ? program.optimized : program.steps;
  return (
    <ol className="text-xl leading-[1.55]">
      {lines.map((line, i) => (
        <li key={i} className={line === program.steps[i] ? "" : "text-magenta"}>
          {line}
        </li>
      ))}
    </ol>
  );
}

export function CompilerDemo() {
  const [source, setSource] = useState("(x + y) * 2 - 5");
  const [stage, setStage] = useState(1);
  const program = compile(source);

  return (
    <div className="flex min-w-0 flex-col gap-[18px]">
      <div className="text-[max(18px,min(22px,calc(26*var(--u))))] leading-[1.6]">
        <p>Adad x = 10;</p>
        <p>Adad y = 20;</p>
        <label className="flex items-baseline gap-2">
          <span className="shrink-0">Adad z =</span>
          <input
            type="text"
            aria-label="Expression for z"
            maxLength={26}
            spellCheck={false}
            autoCapitalize="off"
            autoComplete="off"
            value={source}
            onChange={(e) => setSource(e.target.value)}
            className="min-w-0 flex-1 rounded-none bg-pink px-2 pb-1 pt-2 leading-[1.2] text-ink"
          />
          ;
        </label>
        <p>Dikhao(z);</p>
      </div>
      <Choices names={STAGES.map((s) => s.name)} picked={stage} onPick={setStage} />
      <div className="min-h-[calc(240*var(--u))]" aria-live="polite">
        {"error" in program ? (
          <p className="text-[22px] text-magenta">{program.error}</p>
        ) : (
          <Stage key={source} program={program} stage={stage} source={source} />
        )}
      </div>
      <Note>{STAGES[stage].says} A browser sketch of the real compiler, for sums only.</Note>
    </div>
  );
}

const COLUMNS = 14;
const CELLS = Array.from({ length: COLUMNS * 8 }, (_, i) => ({
  known: seeded(i) < 0.24,
  scale: 0.28 + 0.17 * Math.floor(seeded(i + 500) * 5),
  delay: ((i % COLUMNS) + Math.floor(i / COLUMNS)) * 0.03,
}));

export function RatingsDemo() {
  const [filled, setFilled] = useState(false);
  return (
    <div className="flex min-w-0 flex-col items-start gap-4">
      <div
        role="img"
        aria-label={`Grid of users against films. Black dots are known ratings${filled ? ", pink dots are predicted ones" : ""}.`}
        className="grid w-full md:max-w-[calc(600*var(--u))] grid-cols-[repeat(14,minmax(0,1fr))] gap-0.5"
      >
        {CELLS.map(({ known, scale, delay }, i) => (
          <span
            key={i}
            className={`aspect-square rounded-full transition-transform duration-[400ms] ease-[cubic-bezier(.2,1.4,.4,1)] ${
              known ? "bg-ink" : "bg-pink"
            }`}
            style={{
              transform: `scale(${known || filled ? scale.toFixed(2) : 0})`,
              transitionDelay: filled ? `${delay.toFixed(2)}s` : "0s",
            }}
          />
        ))}
      </div>
      <button type="button" className="dymo uppercase" onClick={() => setFilled(!filled)}>
        {filled ? "Back to what we know" : "Guess the rest"}
      </button>
      <Note>
        Rows are people, columns are films. Black is what they told us, pink is the model&apos;s guess, and bigger means they&apos;d like it more. Made-up values.
      </Note>
    </div>
  );
}

// Images per grade in the APTOS 2019 training set.
const GRADES: [string, number][] = [
  ["No retinopathy", 1805],
  ["Mild", 370],
  ["Moderate", 999],
  ["Severe", 193],
  ["Proliferative", 295],
];
const MOST = Math.max(...GRADES.map(([, n]) => n));

export function GradesDemo() {
  const [balanced, setBalanced] = useState(false);
  return (
    <div className="flex min-w-0 flex-col items-start gap-5">
      <ul className="w-full space-y-[calc(16*var(--u))]">
        {GRADES.map(([name, count]) => {
          const real = (count / MOST) * 100;
          return (
            <li key={name}>
              <span className="flex justify-between">
                <span>{name}</span>
                <span>{count.toLocaleString("en-US")}</span>
              </span>
              <span className="mt-1 flex h-[calc(24*var(--u))]">
                <span className="paper-black" style={{ width: `${real}%` }} />
                <span
                  className="paper-pink transition-[width] duration-700 ease-settle"
                  style={{ width: balanced ? `${100 - real}%` : 0 }}
                />
              </span>
            </li>
          );
        })}
      </ul>
      <button type="button" className="dymo uppercase" onClick={() => setBalanced(!balanced)}>
        {balanced ? "Show real images only" : "Balance the grades"}
      </button>
      <Note>Black is real images per grade in APTOS 2019. Pink is the gap we tried to fill with drawn ones.</Note>
    </div>
  );
}

const ROLES = ["Visitor", "Listing owner"];
const ACTIONS = ["View", "Create", "Edit", "Delete"];

export function RolesDemo() {
  const [role, setRole] = useState(0);
  return (
    <div className="flex min-w-0 flex-col gap-4">
      <Choices names={ROLES} picked={role} onPick={setRole} />
      <ul
        className="flex flex-col items-start font-anton text-[calc(74*var(--u))] uppercase leading-[1.06]"
        aria-live="polite"
      >
        {ACTIONS.map((action, i) => {
          const allowed = role === 1 || i === 0;
          return (
            <li
              key={action}
              className="bg-[linear-gradient(#ff3b8d,#ff3b8d)] bg-[position:0_56%] bg-no-repeat transition-[background-size] duration-[400ms] ease-out"
              style={{ backgroundSize: `${allowed ? 0 : 100}% 12px` }}
            >
              {action}
              {!allowed && <span className="sr-only"> (not allowed)</span>}
            </li>
          );
        })}
      </ul>
      <Note>Switch who&apos;s signed in and watch what they&apos;re allowed to touch.</Note>
    </div>
  );
}
