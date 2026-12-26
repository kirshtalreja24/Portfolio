/** Geometry for the drawn cobwebs. Pure, so the server and the browser draw the same web. */

export interface WebNode {
  x: number;
  y: number;
  /** Offset from rest, and its velocity, while the web is being pulled. */
  ox: number;
  oy: number;
  vx: number;
  vy: number;
}

export interface Web {
  hub: [number, number];
  rays: { nodes: WebNode[]; tip: [number, number] }[];
  /** How far each thread bows towards the hub, 0 to 1. */
  sag: number;
  /** Joins the last ray back to the first. */
  closed: boolean;
}

export const HERO_BOX = { width: 1440, height: 760 };
export const CORNER_BOX = { width: 420, height: 420 };

/** Repeatable pseudo-random number in [0, 1), so irregularities never change between renders. */
export function seeded(n: number) {
  const x = Math.sin(n * 127.1 + 11.7) * 43758.5453;
  return x - Math.floor(x);
}

function ray([hx, hy]: [number, number], angle: number, length: number, rings: number, power: number, tip: number) {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  const nodes = Array.from({ length: rings }, (_, j): WebNode => {
    const r = length * Math.pow((j + 1.2) / (rings + 0.2), power);
    return { x: hx + c * r, y: hy + s * r, ox: 0, oy: 0, vx: 0, vy: 0 };
  });
  return { nodes, tip: [hx + c * tip, hy + s * tip] as [number, number] };
}

export function heroWeb(): Web {
  const count = 23;
  const hub: [number, number] = [957.6, 326.8];
  const rays = Array.from({ length: count }, (_, i) => {
    const angle = ((i + (seeded(i + 40) - 0.5) * 0.42) / count) * Math.PI * 2;
    const c = Math.cos(angle);
    const s = Math.sin(angle);
    // Shorter towards the lower left, where the name sits.
    const length = 410 * (0.84 + seeded(i + 7) * 0.3) * (c < -0.3 && s > 0.1 ? 0.84 : 1);
    const anchored = (s < -0.15 || c > 0.35) && i % 2 === 0;
    return ray(hub, angle, length, 13, 1.12, anchored ? 1600 : length * 1.09);
  });
  return { hub, rays, sag: 0.13, closed: true };
}

export function cornerWeb(): Web {
  const count = 8;
  const hub: [number, number] = [0, CORNER_BOX.height];
  const rays = Array.from({ length: count }, (_, i) => {
    const wobble = i > 0 && i < count - 1 ? (seeded(i + 21) - 0.5) * 0.35 : 0;
    const angle = ((-(0.03 + (0.94 * (i + wobble)) / (count - 1)) * Math.PI) / 2);
    const length = 377 * (i === 0 ? 1.02 : 0.86 + seeded(i + 5) * 0.24);
    return ray(hub, angle, length, 9, 1.1, length * 1.1);
  });
  return { hub, rays, sag: 0.17, closed: false };
}

export function drawWeb({ hub: [hx, hy], rays, sag, closed }: Web) {
  const point = (x: number, y: number) => `${x.toFixed(1)} ${y.toFixed(1)}`;
  let d = "";
  for (const { nodes, tip } of rays) {
    d += `M${point(hx, hy)}`;
    for (const n of nodes) d += `L${point(n.x + n.ox, n.y + n.oy)}`;
    d += `L${point(...tip)}`;
  }
  const rings = rays[0].nodes.length;
  for (let j = 0; j < rings; j++) {
    for (let i = 0; i < rays.length - (closed ? 0 : 1); i++) {
      // A few outer threads of the full web are broken.
      if (closed && j > rings - 4 && seeded(i * 13 + j) < 0.2) continue;
      const a = rays[i].nodes[j];
      const b = rays[(i + 1) % rays.length].nodes[j];
      const [ax, ay, bx, by] = [a.x + a.ox, a.y + a.oy, b.x + b.ox, b.y + b.oy];
      const [mx, my] = [(ax + bx) / 2, (ay + by) / 2];
      d += `M${point(ax, ay)}Q${point(mx + (hx - mx) * sag, my + (hy - my) * sag)} ${point(bx, by)}`;
    }
  }
  return d;
}
