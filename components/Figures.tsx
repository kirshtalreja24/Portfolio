/** One small drawing per lead project, each showing what the project does. */

const SIGNATURE = [
  "M86 234C86 262 112 256 125 225C138 195 152 165 149 140C146 112 108 112 105 140C104 152 112 160 124 164",
  "M231 138C232 112 206 116 192 138C176 162 164 178 146 177C164 182 160 205 164 225C168 262 196 258 213 220",
  "M240 205C232 225 226 252 240 253C258 253 278 215 292 193C292 205 318 195 320 207C320 222 308 252 324 253C342 253 362 215 376 192C378 215 402 235 392 248C384 257 364 252 358 245",
  "M392 248C420 235 470 160 470 132C470 116 452 118 446 142C440 175 434 220 427 254C436 222 456 194 474 194C500 196 466 250 490 253C504 253 516 232 522 220",
  "M252 167L254 168",
];

function Signature() {
  return (
    <svg viewBox="46 20 528 312" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
      {SIGNATURE.map((d, i) => (
        <path key={d} d={d} pathLength={1} className="ink" style={{ animationDuration: "0.6s", animationDelay: `${0.3 + i * 0.4}s` }} />
      ))}
    </svg>
  );
}

function SyntaxTree() {
  return (
    <svg viewBox="652 20 528 312" fontSize="34" textAnchor="middle" fill="currentColor">
      <path
        d="M991 97Q950 122 897 145M1027 97Q1070 125 1121 146M860 167Q825 194 784 213M895 167Q930 194 971 213M750 238Q730 260 707 277M780 238Q800 260 823 277"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
      <g className="fill-widow">
        <text x="1009" y="97">−</text>
        <text x="878" y="165">×</text>
        <text x="764" y="233">+</text>
      </g>
      <text x="1140" y="166">5</text>
      <text x="989" y="234">2</text>
      <text x="689" y="302">x</text>
      <text x="840" y="302">y</text>
    </svg>
  );
}

// Radius per cell; negative = a rating the viewer gave (filled), positive = one the model predicts.
const RATINGS = [
  [19, 15, 6, -6, 24, -24, 24, 24],
  [19, 24, 19, 24, 6, 24, 6, 6],
  [24, -24, 15, 6, -20, 6, 24, -20],
  [15, -24, 6, 6, 19, 19, -15, 6],
  [19, 6, 6, -11, 15, 15, 6, -6],
];

function RatingMatrix() {
  return (
    <svg viewBox="1258 20 528 312" fill="none">
      {RATINGS.flatMap((row, y) =>
        row.map((r, x) => (
          <circle
            key={`${x}-${y}`}
            cx={1294 + x * 63.9}
            cy={73 + y * 58.2}
            r={Math.abs(r)}
            className={r < 0 ? "fill-ink" : "stroke-widow"}
            strokeWidth={r < 0 ? 0 : 2}
          />
        ))
      )}
    </svg>
  );
}

const FIGURES = [
  { id: "inkmimic", label: "InkMimic", Drawing: Signature },
  { id: "urdu-compiler", label: "Urdu Compiler", Drawing: SyntaxTree },
  { id: "cgan-recommender", label: "CGAN Recommender", Drawing: RatingMatrix },
];

export default function Figures() {
  return (
    <ul className="grid grid-cols-1 gap-x-[2.7vw] gap-y-10 min-[480px]:grid-cols-3 md:col-start-2">
      {FIGURES.map(({ id, label, Drawing }) => (
        <li key={id}>
          <a href={`#${id}`} data-project className="group block max-w-72 md:max-w-none">
            <span aria-hidden="true" className="block">
              <Drawing />
            </span>
            <span className="mt-2 inline-block underline decoration-transparent decoration-1 underline-offset-[0.3em] transition-colors group-hover:decoration-ink">
              {label}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
