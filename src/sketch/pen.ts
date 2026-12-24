/**
 * Turns straight lines, boxes and circles into slightly shaky SVG paths.
 * Everything is seeded, so the prerendered HTML and the browser draw the same thing.
 */
export type Point = [number, number];

type Shake = number | Point;

export function createPen(seed: number, shake: Shake = 1) {
  const [shakeX, shakeY] = typeof shake === "number" ? [shake, shake] : shake;
  let state = seed * 7919 + 17;

  // mulberry32
  function random() {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  const wobble = ([x, y]: Point): Point => [
    x + (random() * 2 - 1) * shakeX,
    y + (random() * 2 - 1) * shakeY,
  ];

  /** A smooth curve through the points (Catmull-Rom converted to beziers). */
  function curve(...points: Point[]) {
    const p = points.map(wobble);
    const f = (n: number) => n.toFixed(1);
    let d = `M${f(p[0][0])} ${f(p[0][1])}`;
    for (let i = 0; i < p.length - 1; i++) {
      const before = p[i - 1] ?? p[i];
      const from = p[i];
      const to = p[i + 1];
      const after = p[i + 2] ?? to;
      d += `C${f(from[0] + (to[0] - before[0]) / 6)} ${f(from[1] + (to[1] - before[1]) / 6)}`;
      d += ` ${f(to[0] - (after[0] - from[0]) / 6)} ${f(to[1] - (after[1] - from[1]) / 6)}`;
      d += ` ${f(to[0])} ${f(to[1])}`;
    }
    return d;
  }

  function line(x1: number, y1: number, x2: number, y2: number) {
    const steps = Math.max(2, Math.round(Math.hypot(x2 - x1, y2 - y1) / 35));
    const points: Point[] = [];
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      points.push([x1 + (x2 - x1) * t, y1 + (y2 - y1) * t]);
    }
    return curve(...points);
  }

  /** Joined straight lines, each drawn as its own stroke. */
  function lines(...points: Point[]) {
    return points
      .slice(1)
      .map((to, i) => line(points[i][0], points[i][1], to[0], to[1]))
      .join("");
  }

  function box(x: number, y: number, w: number, h: number) {
    return lines([x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]);
  }

  /** An ellipse that overlaps itself a little where the pen comes back round. */
  function circle(cx: number, cy: number, rx: number, ry = rx) {
    const start = random() * Math.PI * 2;
    const points: Point[] = [];
    for (let i = 0; i <= 9; i++) {
      const angle = start + (i / 8) * Math.PI * 2;
      points.push([cx + Math.cos(angle) * rx, cy + Math.sin(angle) * ry]);
    }
    return curve(...points);
  }

  function waves(x1: number, x2: number, y: number, height = 4, length = 16) {
    const points: Point[] = [];
    for (let x = x1, i = 0; x <= x2; x += length / 2, i++) {
      points.push([x, y + (i % 2 ? height : 0)]);
    }
    return curve(...points);
  }

  return { curve, line, lines, box, circle, waves };
}
