/**
 * A browser sketch of the Urdu compiler: the same stages, token names and messages, for
 * arithmetic only. x is 10 and y is 20, as declared in the program around the expression.
 */

interface Token {
  text: string;
  kind: string;
}

interface Expr {
  text: string;
  token?: Token;
  kids: Expr[];
}

interface Value {
  n: number;
  float?: boolean;
}

export interface TreeNode {
  text: string;
  operator: boolean;
  x: number;
  depth: number;
}

export interface Program {
  tokens: Token[];
  nodes: TreeNode[];
  /** Parent and child, top of the tree first. */
  links: [TreeNode, TreeNode][];
  leaves: number;
  depth: number;
  steps: string[];
  optimized: string[];
  output: string;
}

const SYMBOLS = new Map([
  ["+", "PLUS"],
  ["-", "MINUS"],
  ["*", "MULTIPLY"],
  ["/", "DIVIDE"],
  ["(", "LPAREN"],
  [")", "RPAREN"],
]);
const OPCODES: Record<string, string> = { "+": "add", "-": "sub", "*": "mul", "/": "div" };
const VARIABLES = new Map<string, Value>([
  ["x", { n: 10 }],
  ["y", { n: 20 }],
]);

class CompileError extends Error {}

function tokenize(source: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  while (i < source.length) {
    const rest = source.slice(i);
    const c = source[i];
    const number = /^\d+(\.\d+)?/.exec(rest);
    const name = /^[A-Za-z_]\w*/.exec(rest);
    if (/\s/.test(c)) {
      i++;
      continue;
    }
    if (number) tokens.push({ text: number[0], kind: number[1] ? "FLOAT" : "INTEGER" });
    else if (name) tokens.push({ text: name[0], kind: "IDENTIFIER" });
    else if (SYMBOLS.has(c)) tokens.push({ text: c, kind: SYMBOLS.get(c)! });
    else if (/[<>=!&|;"]/.test(c)) throw new CompileError("This sketch only does sums: + - * / and brackets.");
    else throw new CompileError(`Unknown character '${c}' at line 3`);
    i += tokens[tokens.length - 1].text.length;
  }
  return tokens;
}

function parse(tokens: Token[]): Expr {
  let p = 0;
  const unexpected = () => new CompileError(`Unexpected token ${tokens[p]?.text ?? ";"} at line 3`);

  const primary = (): Expr => {
    const token = tokens[p];
    if (!token) throw unexpected();
    if (token.text === "-") {
      p++;
      return { text: "-", kids: [primary()] };
    }
    if (token.text === "(") {
      p++;
      const inner = sum();
      if (tokens[p]?.text !== ")") throw new CompileError("Expected ')' at line 3");
      p++;
      return inner;
    }
    if (SYMBOLS.has(token.text)) throw unexpected();
    p++;
    return { text: token.text, token, kids: [] };
  };
  const leftToRight = (next: () => Expr, operators: string) => () => {
    let left = next();
    while (tokens[p] && operators.includes(tokens[p].text)) {
      const text = tokens[p++].text;
      left = { text, kids: [left, next()] };
    }
    return left;
  };
  const product = leftToRight(primary, "*/");
  const sum = leftToRight(product, "+-");

  const tree = sum();
  if (p < tokens.length) throw unexpected();
  return tree;
}

/** Prints numbers the way the real compiler does, in Python: floats keep their ".0". */
const print = ({ n, float }: Value) => (float && Number.isInteger(n) ? `${n}.0` : String(n));

function generate(tree: Expr) {
  const steps: string[] = [];
  const folded: string[] = [];
  const visit = (e: Expr): { name: string; value: Value } => {
    if (e.token) {
      if (e.token.kind !== "IDENTIFIER") {
        return { name: e.text, value: { n: parseFloat(e.text), float: e.token.kind === "FLOAT" } };
      }
      const value = VARIABLES.get(e.text);
      if (!value) throw new CompileError(`Variable '${e.text}' used before declaration at line 3`);
      return { name: e.text, value };
    }
    const [a, b] = e.kids.map(visit);
    const name = `t${steps.length}`;
    let value: Value;
    if (!b) {
      steps.push(`${name} = neg ${a.name}`);
      value = { n: -a.value.n, float: a.value.float };
    } else {
      if (e.text === "/" && b.value.n === 0) throw new CompileError("You can't divide by zero.");
      steps.push(`${name} = ${a.name} ${OPCODES[e.text]} ${b.name}`);
      const [l, r] = [a.value.n, b.value.n];
      value = {
        n: e.text === "+" ? l + r : e.text === "-" ? l - r : e.text === "*" ? l * r : l / r,
        float: a.value.float || b.value.float || e.text === "/",
      };
    }
    folded.push(`${name} = ${print(value)}`);
    return { name, value };
  };
  return { ...visit(tree), steps, folded };
}

function layOut(tree: Expr) {
  const nodes: TreeNode[] = [];
  const links: [TreeNode, TreeNode][] = [];
  let leaves = 0;
  let deepest = 0;
  const place = (e: Expr, depth: number): TreeNode => {
    deepest = Math.max(deepest, depth);
    const kids = e.kids.map((kid) => place(kid, depth + 1));
    const x = kids.length ? kids.reduce((sum, kid) => sum + kid.x, 0) / kids.length : leaves++;
    const node = { text: e.text, operator: kids.length > 0, x, depth };
    kids.forEach((kid) => links.push([node, kid]));
    nodes.push(node);
    return node;
  };
  place(tree, 0);
  links.sort(([a], [b]) => a.depth - b.depth);
  return { nodes, links, leaves, depth: deepest };
}

export function compile(source: string): Program | { error: string } {
  try {
    const tokens = tokenize(source);
    const tree = parse(tokens);
    const { name, value, steps, folded } = generate(tree);
    const output = print(value);
    const wrap = (body: string[], result: string) => ["x = 10", "y = 20", ...body, `z = ${name}`, `Dikhao ${result}`];
    return { tokens, ...layOut(tree), steps: wrap(steps, "z"), optimized: wrap(folded, output), output };
  } catch (e) {
    if (e instanceof CompileError) return { error: e.message };
    throw e;
  }
}
