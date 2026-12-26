"use client";

import { useState, type ReactNode } from "react";
import { compile, type Program } from "@/lib/compiler";
import { HANDS, PAGE, handwrite } from "@/lib/handwriting";
import { seeded } from "@/lib/web";

/** One small working sketch per project. `run` changes each time its row opens, to replay it. */
type DemoProps = { run: number };

function Choices({ names, picked, onPick }: { names: string[]; picked: number; onPick: (i: number) => void }) {
  return (
    <div className="flex flex-wrap gap-x-6">
      {names.map((name, i) => (
        <button key={name} type="button" className="choice" aria-pressed={i === picked} onClick={() => onPick(i)}>
          {name}
        </button>
      ))}
    </div>
  );
}

const Note = ({ children }: { children: ReactNode }) => <p className="text-small text-faint">{children}</p>;

export function HandwritingDemo({ run }: DemoProps) {
  const [text, setText] = useState("Hello, this is Kirsh");
  const [hand, setHand] = useState(0);
  // Strokes already on the page when typing: only the new ones wait their turn to be drawn.
  const [written, setWritten] = useState(0);
  const strokes = handwrite(text, HANDS[hand]);

  return (
    <div className="space-y-3">
      <label className="block text-faint">
        Type something
        <input
          type="text"
          maxLength={52}
          value={text}
          onChange={(e) => {
            setWritten(strokes.length);
            setText(e.target.value);
          }}
          className="field text-ink"
        />
      </label>
      <svg role="img" aria-label={`Handwritten: ${text}`} viewBox={`0 0 ${PAGE.width} ${PAGE.height}`} className="w-full">
        <g fill="none" stroke="currentColor" strokeWidth={HANDS[hand].pen} strokeLinecap="round" strokeLinejoin="round">
          {strokes.map((d, i) => (
            <path
              key={`${run}-${hand}-${i}`}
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
      <Note>A small sketch of the idea, drawn in your browser. The real model learns from your own samples.</Note>
    </div>
  );
}

const STAGES = [
  { name: "Tokens", says: "It splits your line into labelled pieces." },
  { name: "Tree", says: "It works out the order: the lowest branches run first." },
  { name: "Steps", says: "It breaks the sum into one small step at a time." },
  { name: "Optimised", says: "It works out what it can before the program runs, shown in red." },
  { name: "Output", says: "It runs the program." },
];

const GLYPH: Record<string, string> = { "*": "×", "-": "−" };

function Tree({ program, source }: { program: Program; source: string }) {
  const { nodes, links, leaves, depth } = program;
  const x = (n: { x: number }) => (leaves < 2 ? 280 : 40 + n.x * (480 / (leaves - 1)));
  const y = (n: { depth: number }) => 26 + n.depth * (depth ? Math.min(74, 218 / depth) : 0);
  return (
    <svg role="img" aria-label={`Syntax tree for ${source}`} viewBox="0 0 560 270" className="w-full">
      {links.map(([a, b], i) => (
        <path
          key={i}
          d={`M${x(a)} ${y(a)}Q${(x(a) + x(b)) / 2} ${(y(a) + y(b)) / 2 + 9} ${x(b)} ${y(b)}`}
          pathLength={1}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          className="ink"
          style={{ animationDelay: `${(i * 0.07).toFixed(2)}s` }}
        />
      ))}
      {nodes.map((n, i) => (
        <g key={i} textAnchor="middle" className={n.operator ? "fill-widow" : "fill-ink"}>
          <circle cx={x(n)} cy={y(n)} r={n.operator ? 15 : 9 + n.text.length * 5} className="fill-paper" />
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
      <ul className="flex flex-wrap gap-x-6 gap-y-5">
        {program.tokens.map((token, i) => (
          <li key={i}>
            <span className="block text-title">{token.text}</span>
            <span className="text-small text-faint">{token.kind}</span>
          </li>
        ))}
      </ul>
    );
  }
  if (stage === 1) return <Tree program={program} source={source} />;
  if (stage === 4) {
    return (
      <p className="text-[clamp(4.5rem,9vw,10rem)] font-medium leading-none tracking-[-0.05em] [overflow-wrap:anywhere]">
        {program.output}
      </p>
    );
  }
  const lines = stage === 3 ? program.optimized : program.steps;
  return (
    <ol className="text-lead">
      {lines.map((line, i) => (
        <li key={i} className={line === program.steps[i] ? "" : "text-widow"}>
          {line}
        </li>
      ))}
    </ol>
  );
}

export function CompilerDemo({ run }: DemoProps) {
  const [source, setSource] = useState("(x + y) * 2 - 5");
  const [stage, setStage] = useState(1);
  const program = compile(source);

  return (
    <div className="space-y-4">
      <div className="text-lead">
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
            className="field min-w-0 flex-1 text-widow"
          />
          ;
        </label>
        <p>Dikhao(z);</p>
      </div>
      <Choices names={STAGES.map((s) => s.name)} picked={stage} onPick={setStage} />
      <div className="min-h-[17rem]" aria-live="polite">
        {"error" in program ? (
          <p className="text-lead text-widow">{program.error}</p>
        ) : (
          <Stage key={`${run}-${source}`} program={program} stage={stage} source={source} />
        )}
      </div>
      <Note>{STAGES[stage].says} This is a browser sketch of the real compiler, for sums only.</Note>
    </div>
  );
}

const COLUMNS = 14;
const CELLS = Array.from({ length: COLUMNS * 8 }, (_, i) => ({
  known: seeded(i) < 0.24,
  scale: 0.22 + 0.17 * Math.floor(seeded(i + 500) * 5),
  delay: ((i % COLUMNS) + Math.floor(i / COLUMNS)) * 0.03,
}));

export function RatingsDemo() {
  const [filled, setFilled] = useState(false);
  return (
    <div className="space-y-3">
      <div
        role="img"
        aria-label={`Grid of users against films. Solid dots are known ratings${filled ? ", red rings are predicted ones" : ""}.`}
        className="grid grid-cols-[repeat(14,minmax(0,1fr))] gap-1"
      >
        {CELLS.map(({ known, scale, delay }, i) => (
          <span
            key={i}
            className={`aspect-square rounded-full transition-transform duration-[400ms] ease-settle ${
              known ? "bg-ink" : "border-2 border-widow"
            }`}
            style={{
              transform: `scale(${known || filled ? scale.toFixed(2) : 0})`,
              transitionDelay: filled ? `${delay.toFixed(2)}s` : "0s",
            }}
          />
        ))}
      </div>
      <button type="button" className="choice choice-action" onClick={() => setFilled(!filled)}>
        {filled ? "Back to known ratings" : "Predict the missing ratings"}
      </button>
      <Note>
        Each row is a user, each column a film, and a bigger dot is a higher rating. Illustrative values.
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
    <div className="space-y-5">
      <ul className="space-y-5">
        {GRADES.map(([name, count]) => (
          <li key={name}>
            <span className="flex justify-between">
              <span>{name}</span>
              <span className="tabular-nums">{count.toLocaleString("en-US")}</span>
            </span>
            <span className="mt-1.5 flex h-[5px] items-center">
              <span className="h-full bg-ink" style={{ width: `${(count / MOST) * 100}%` }} />
              <span className="h-px flex-1">
                <span
                  className={`block h-px origin-left bg-widow transition-transform duration-[800ms] ease-settle ${
                    balanced ? "" : "scale-x-0"
                  }`}
                />
              </span>
            </span>
          </li>
        ))}
      </ul>
      <button type="button" className="choice choice-action" onClick={() => setBalanced(!balanced)}>
        {balanced ? "Show real images only" : "Balance the grades"}
      </button>
      <Note>Black is real images per grade in APTOS 2019. Red is the gap synthetic ones can fill.</Note>
    </div>
  );
}

const ROLES = ["Visitor", "Listing owner"];
const ACTIONS = ["View", "Create", "Edit", "Delete"];

export function RolesDemo() {
  const [role, setRole] = useState(0);
  return (
    <div className="space-y-3">
      <Choices names={ROLES} picked={role} onPick={setRole} />
      <ul className="text-display leading-[1.12] tracking-[-0.03em]" aria-live="polite">
        {ACTIONS.map((action, i) => {
          const allowed = role === 1 || i === 0;
          return (
            <li key={action}>
              <span className={`relative inline-block transition-colors duration-300 ${allowed ? "" : "text-faint"}`}>
                {action}
                {!allowed && <span className="sr-only"> (not allowed)</span>}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-[58%] h-0.5 origin-left bg-widow transition-transform duration-[450ms] ease-settle ${
                    allowed ? "scale-x-0" : ""
                  }`}
                />
              </span>
            </li>
          );
        })}
      </ul>
      <Note>Pick who&apos;s signed in to see what they can do to a listing.</Note>
    </div>
  );
}
