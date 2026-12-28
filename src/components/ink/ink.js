/*
  Pen and brush for Przykład 11. A line is a list of points [x, y]; stroke() gives it the outline
  of a pen stroke that swells, thins out and trembles a little. Everything random comes from a
  seed, so a drawing looks the same on every visit.
*/

export function random(seed) {
  let a = (seed * 2654435761) >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Smooth noise along a line, from -1 to 1. */
function noise(seed) {
  const next = random(seed);
  const values = Array.from({ length: 512 }, () => next() * 2 - 1);
  return (x) => {
    const i = Math.floor(x + 64);
    const t = x + 64 - i;
    const s = t * t * (3 - 2 * t);
    return values[i & 511] * (1 - s) + values[(i + 1) & 511] * s;
  };
}

/** Points as an SVG path. */
export const path = (points) => `M${points.map(([x, y]) => `${+x.toFixed(1)} ${+y.toFixed(1)}`).join('L')}`;

/** Points along a chain: the start [x, y], then straight parts [x, y] or curves [x1, y1, x2, y2, x, y]. */
export function chain([start, ...parts], step = 4) {
  const out = [start];
  let [x0, y0] = start;
  for (const part of parts) {
    const [x, y] = part.slice(-2);
    const [x1, y1, x2, y2] = part.length === 6 ? part : [x0 + (x - x0) / 3, y0 + (y - y0) / 3, x0 + ((x - x0) * 2) / 3, y0 + ((y - y0) * 2) / 3];
    const long = Math.hypot(x1 - x0, y1 - y0) + Math.hypot(x2 - x1, y2 - y1) + Math.hypot(x - x2, y - y2);
    const n = Math.max(2, Math.round(long / step));
    for (let i = 1; i <= n; i++) {
      const t = i / n;
      const u = 1 - t;
      out.push([
        u * u * u * x0 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * x,
        u * u * u * y0 + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * y,
      ]);
    }
    [x0, y0] = [x, y];
  }
  return out;
}

/** A line from one point to another that sags by `bow` px. */
export function line(x1, y1, x2, y2, bow = 0) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const long = Math.hypot(dx, dy) || 1;
  const nx = (-dy / long) * bow;
  const ny = (dx / long) * bow;
  return chain([[x1, y1], [x1 + dx * 0.33 + nx, y1 + dy * 0.33 + ny, x1 + dx * 0.67 + nx, y1 + dy * 0.67 + ny, x2, y2]]);
}

/**
 * A loop round cx, cy that overshoots its own start, as when a word is circled by hand.
 * `full` above 2 fills out its corners, which leaves room for the ends of a long phrase.
 */
export function loop(cx, cy, rx, ry, { from = -2.4, turns = 1.1, drift = 0.06, tilt = -0.03, full = 2 } = {}) {
  const push = (v) => Math.sign(v) * Math.abs(v) ** (2 / full);
  const n = Math.round(60 * turns + (rx * turns) / 4);
  return Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n;
    const a = from + t * turns * Math.PI * 2;
    const k = 1 + drift * (t - 0.5);
    const x = push(Math.cos(a)) * rx * k;
    const y = push(Math.sin(a)) * ry * k * (1 + 0.05 * Math.cos(a * 2));
    return [cx + x * Math.cos(tilt) - y * Math.sin(tilt), cy + x * Math.sin(tilt) + y * Math.cos(tilt)];
  });
}

/** A wavy underline. */
export function wave(x1, y, x2, height = 3.2, long = 54) {
  const n = Math.round((x2 - x1) / 3);
  return Array.from({ length: n + 1 }, (_, i) => [x1 + ((x2 - x1) * i) / n, y + Math.sin((((x2 - x1) * i) / n / long) * Math.PI * 2) * height]);
}

/**
 * The outline of a pen stroke along `points`.
 *   width            at its fullest, in px       tremble   how far it strays, in px
 *   start, end       shares of its length in which it swells and thins out, down to `thin`
 *   rough            how uneven its edge is
 */
export function stroke(points, { width = 3, seed = 1, tremble = 0.8, start = 0.08, end = 0.25, thin = 0.18, rough = 0.18 } = {}) {
  const nx = noise(seed);
  const ny = noise(seed + 71);
  const nw = noise(seed + 137);
  let long = 0;
  const at = points.map((p, i) => (long += i ? Math.hypot(p[0] - points[i - 1][0], p[1] - points[i - 1][1]) : 0));
  const bent = points.map(([x, y], i) => [x + nx(at[i] / 46) * tremble, y + ny(at[i] / 46) * tremble]);
  const left = [];
  const right = [];
  bent.forEach(([x, y], i) => {
    const a = bent[Math.max(0, i - 1)];
    const b = bent[Math.min(bent.length - 1, i + 1)];
    const m = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const t = at[i] / long;
    const swell = thin + (1 - thin) * Math.sqrt(Math.min(1, t / start));
    const fade = thin + (1 - thin) * Math.min(1, (1 - t) / end) ** 0.7;
    const half = (width / 2) * swell * fade * (1 + nw(at[i] / 30) * rough + nw(at[i] / 7) * rough * 0.35);
    const dx = (-(b[1] - a[1]) / m) * half;
    const dy = ((b[0] - a[0]) / m) * half;
    left.push([x + dx, y + dy]);
    right.push([x - dx, y - dy]);
  });
  return `${path(left.concat(right.reverse()))}Z`;
}

/** The upper edge of a field painted with a broad brush: the field, and streaks where it ran dry. */
export function brushed(width, height, seed) {
  const next = random(seed);
  const [n1, n2, n3] = [noise(seed), noise(seed + 5), noise(seed + 9)];
  const top = (x) => height * 0.5 + n1(x / 520) * height * 0.22 + n2(x / 150) * height * 0.05 + n3(x / 22) * 1.1;
  const rim = [];
  for (let x = -10; x <= width + 10; x += 8) rim.push([x, top(x)]);
  const streak = (above, long, thick) => {
    const x = next() * (width + 200) - 200;
    const n = Math.ceil(long / 14);
    const points = Array.from({ length: n + 1 }, (_, i) => [x + (long * i) / n, top(x + (long * i) / n) - above]);
    return stroke(points, { width: thick, seed: (next() * 1e4) | 0, tremble: 0.7, start: 0.02 + next() * 0.05, end: 0.55, thin: 0.02, rough: 0.5 });
  };
  const many = Math.max(8, width / 110);
  let field = `${path(rim)}L${width + 10} ${height + 2}L-10 ${height + 2}Z`;
  let gaps = '';
  for (let i = 0; i < many; i++) field += streak(2 + next() * next() * height * 0.24, 120 + next() * 460, 1 + next() * 5);
  for (let i = 0; i < many; i++) gaps += streak(-4 - next() * next() * height * 0.32, 90 + next() * 420, 0.8 + next() * 4);
  return { field, gaps };
}
