/*
  Geometry of the red thread of Przykład 7. Everything is computed in CSS pixels, so the thread
  can start at a letter, pass a photo and end at a form whatever the size of the screen.

    draw(x, y, angle)      a thread that starts at a point, heading `angle` (degrees, 0 = right,
                           90 = down); .to() leads it on, .turn() takes it round a corner,
                           .along() lets it follow a curve; .d is the path for <path d>
    tangle(...)            curve for .along(): loops thrown around a middle, as when thread slips
    loops(...)             curve for .along(): a row of loops, like the "eee" of a writing exercise
    crossings(thread, gap) where a thread crosses itself: the pieces that lie on top, as a path
    ball(cx, cy, r)        a wound ball: its turns, and where a thread can run into the last one
*/

const TAU = Math.PI * 2;
const f = (n) => Number(n.toFixed(1));

export function draw(x, y, angle = 0) {
  let [px, py] = [x, y];
  let [dx, dy] = [Math.cos((angle * Math.PI) / 180), Math.sin((angle * Math.PI) / 180)];
  let d = `M${f(x)} ${f(y)}`;
  const points = [{ x, y, at: 0 }]; // the same line as short straight steps, with the length so far

  // One cubic piece from (px, py) with handles (ax, ay) and (bx, by) to (x1, y1).
  function piece(ax, ay, bx, by, x1, y1) {
    d += `C${f(ax)} ${f(ay)} ${f(bx)} ${f(by)} ${f(x1)} ${f(y1)}`;
    const n = Math.max(2, Math.ceil((Math.hypot(ax - px, ay - py) + Math.hypot(bx - ax, by - ay) + Math.hypot(x1 - bx, y1 - by)) / 6));
    for (let i = 1; i <= n; i += 1) {
      const [t, u] = [i / n, 1 - i / n];
      const [k0, k1, k2, k3] = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t];
      const last = points.at(-1);
      const next = { x: k0 * px + k1 * ax + k2 * bx + k3 * x1, y: k0 * py + k1 * ay + k2 * by + k3 * y1 };
      next.at = last.at + Math.hypot(next.x - last.x, next.y - last.y);
      points.push(next);
    }
    [px, py] = [x1, y1];
  }

  const thread = {
    /** On to a point, arriving with `angle1`. `pull`: how far the curve keeps its old direction. */
    to(x1, y1, angle1, pull = 0.42, pull1 = pull) {
      const size = Math.hypot(x1 - px, y1 - py);
      const [ex, ey] = [Math.cos((angle1 * Math.PI) / 180), Math.sin((angle1 * Math.PI) / 180)];
      piece(px + dx * size * pull, py + dy * size * pull, x1 - ex * size * pull1, y1 - ey * size * pull1, x1, y1);
      [dx, dy] = [ex, ey];
      return thread;
    },
    /** Straight on, then round a corner of radius `r`, to a point where it heads `angle1`. */
    turn(x1, y1, angle1, r) {
      const [ex, ey] = [Math.cos((angle1 * Math.PI) / 180), Math.sin((angle1 * Math.PI) / 180)];
      const ahead = (x1 - px) * dx + (y1 - py) * dy; // how far the corner is
      const [cx, cy] = [px + dx * ahead, py + dy * ahead];
      const now = (Math.atan2(dy, dx) * 180) / Math.PI;
      if (ahead > r) thread.to(cx - dx * r, cy - dy * r, now);
      return thread.to(cx + ex * r, cy + ey * r, angle1, 0.39).to(x1, y1, angle1);
    },
    /** Follows curve(t) for t from 0 to 1 in `steps` pieces; first glides to where it starts. */
    along(curve, steps, pull = 0.42) {
      const h = 0.25 / steps;
      const slope = (t) => {
        const [t0, t1] = [Math.max(0, t - h), Math.min(1, t + h)];
        const [a, b] = [curve(t0), curve(t1)];
        return [(b[0] - a[0]) / (t1 - t0) / steps / 3, (b[1] - a[1]) / (t1 - t0) / steps / 3];
      };
      let [x0, y0] = curve(0);
      let from = slope(0);
      if (Math.hypot(x0 - px, y0 - py) > 0.5) thread.to(x0, y0, (Math.atan2(from[1], from[0]) * 180) / Math.PI, pull);
      for (let i = 1; i <= steps; i += 1) {
        const [x1, y1] = curve(i / steps);
        const to = slope(i / steps);
        piece(x0 + from[0], y0 + from[1], x1 - to[0], y1 - to[1], x1, y1);
        [x0, y0, from] = [x1, y1, to];
      }
      const size = Math.hypot(...from) || 1;
      [dx, dy] = [from[0] / size, from[1] / size];
      return thread;
    },
    points,
    get d() {
      return d;
    },
    get length() {
      return points.at(-1).at;
    },
  };
  return thread;
}

/**
 * Loops thrown around (cx, cy), at most `rx` and `ry` wide. `waves` are [size, turns, phase]:
 * circles running at different speeds whose sum is the path of the thread.
 */
export function tangle(cx, cy, rx, ry, waves) {
  const total = waves.reduce((sum, [size]) => sum + size, 0);
  return (t) => {
    let x = 0;
    let y = 0;
    for (const [size, turns, phase] of waves) {
      x += size * Math.cos(TAU * (turns * t + phase));
      y += size * Math.sin(TAU * (turns * t + phase));
    }
    return [cx + (rx * x) / total, cy + (ry * y) / total];
  };
}

/** The waves of a thread as it fell: a slow round, nine loops over it, two small waves across. */
export const FALL = [[0.9, 0.8, 0.5], [1, 9.3, 0.1], [0.35, -5.7, 0.35], [0.2, 3.3, 0.2]];

/** `count` loops from (x, y) over `length`, `size` high; `down` turns the row by 90 degrees. */
export function loops(x, y, length, size, count, down = false) {
  return (t) => {
    const swell = Math.sin(Math.PI * t) ** 0.5; // the first and the last loops are smaller
    const a = TAU * count * t;
    const rise = size * swell * 0.5 * (1 - Math.cos(a));
    const u = length * t + size * 0.36 * swell * Math.sin(a) + rise * 0.3; // leaning forward, like handwriting
    return down ? [x + rise, y + u] : [x + u, y - rise];
  };
}

/**
 * Pieces of a thread that lie over another piece of it, as one path: at its crossings the thread
 * runs over and under in turn, as in a weave. `gap`: how far a crossing reaches along the thread.
 */
export function crossings({ points }, gap) {
  // Only steps in the same or a neighbouring cell can cross.
  const cell = 14;
  const cells = new Map();
  const visits = [];
  for (let j = 0; j < points.length - 1; j += 1) {
    const [c, e] = [points[j], points[j + 1]];
    const [col, row] = [Math.floor(c.x / cell), Math.floor(c.y / cell)];
    for (let k = 0; k < 9; k += 1) {
      for (const i of cells.get(`${col - 1 + (k % 3)},${row - 1 + Math.floor(k / 3)}`) ?? []) {
        if (i > j - 4) continue;
        const [a, b] = [points[i], points[i + 1]];
        const [ux, uy, vx, vy] = [b.x - a.x, b.y - a.y, e.x - c.x, e.y - c.y];
        const det = ux * vy - uy * vx;
        if (Math.abs(det) < 1e-6) continue;
        const s = ((c.x - a.x) * vy - (c.y - a.y) * vx) / det;
        const r = ((c.x - a.x) * uy - (c.y - a.y) * ux) / det;
        if (s < 0 || s >= 1 || r < 0 || r >= 1) continue;
        const sin = Math.abs(det) / (Math.hypot(ux, uy) * Math.hypot(vx, vy));
        const cross = { half: gap / Math.max(sin, 0.22), over: null };
        visits.push({ cross, i, at: a.at + (b.at - a.at) * s }, { cross, i: j, at: c.at + (e.at - c.at) * r });
      }
    }
    const key = `${col},${row}`;
    if (cells.has(key)) cells.get(key).push(j);
    else cells.set(key, [j]);
  }
  visits.sort((a, b) => a.at - b.at);
  let d = '';
  visits.forEach(({ cross, i, at }, k) => {
    cross.over = cross.over === null ? k % 2 === 0 : !cross.over;
    if (!cross.over) return;
    let from = i;
    let to = i + 1;
    while (from > 0 && points[from].at > at - cross.half) from -= 1;
    while (to < points.length - 1 && points[to].at < at + cross.half) to += 1;
    for (let q = from; q <= to; q += 1) d += `${q === from ? 'M' : 'L'}${f(points[q].x)} ${f(points[q].y)}`;
  });
  return d;
}

/** Windings of the ball: [tilt, turn] of a winding's axis in degrees, first and last offset, count. */
const WINDINGS = [
  [70, 20, -0.62, 0.62, 13],
  [64, 140, -0.6, 0.55, 12],
  [38, 250, -0.72, 0.5, 13],
  [78, 78, -0.5, 0.36, 10],
  [52, 318, 0.66, -0.1, 10],
];

/**
 * A wound ball of radius `r` around (cx, cy), seen from the front. `arcs`: one path per turn of
 * the thread, in winding order. `end`: where the last turn comes round the edge, as { x, y,
 * angle }; a thread that arrives there runs on into the ball.
 */
export function ball(cx, cy, r) {
  const arcs = [];
  let end = null;
  for (const [tilt, turn, first, last, count] of WINDINGS) {
    // axis n of the turns, and u, v to draw circles around it
    const [a, b] = [(tilt * Math.PI) / 180, (turn * Math.PI) / 180];
    const n = [Math.sin(a) * Math.cos(b), Math.sin(a) * Math.sin(b), Math.cos(a)];
    const u = [-Math.sin(b), Math.cos(b), 0];
    const v = [n[1] * u[2] - n[2] * u[1], n[2] * u[0] - n[0] * u[2], n[0] * u[1] - n[1] * u[0]];
    for (let k = 0; k < count; k += 1) {
      const h = first + ((last - first) * k) / (count - 1);
      const w = Math.sqrt(1 - h * h);
      // A turn is in front of the ball where n.z h + w v.z sin(q) > 0. (v.z is never positive.)
      const edge = Math.asin(Math.max(-1, Math.min(1, (-n[2] * h) / (w * v[2]))));
      const [q0, q1] = [Math.PI - edge, TAU + edge];
      const at = (q) => [0, 1].map((i) => n[i] * h + w * (Math.cos(q) * u[i] + Math.sin(q) * v[i]));
      const steps = 14;
      const dq = (q1 - q0) / steps;
      const go = (q) => [0, 1].map((i) => (w * (Math.cos(q) * v[i] - Math.sin(q) * u[i]) * dq) / 3);
      const P = (x, y) => `${f(cx + r * x)} ${f(cy + r * y)}`;
      let d = `M${P(...at(q0))}`;
      for (let i = 0; i < steps; i += 1) {
        const [q, z] = [q0 + dq * i, q0 + dq * (i + 1)];
        const [A, B, g, e] = [at(q), at(z), go(q), go(z)];
        d += `C${P(A[0] + g[0], A[1] + g[1])} ${P(B[0] - e[0], B[1] - e[1])} ${P(...B)}`;
      }
      arcs.push(d);
      const [[x, y], [dx, dy]] = [at(q0), go(q0)];
      end = { x: cx + r * x, y: cy + r * y, angle: (Math.atan2(dy, dx) * 180) / Math.PI };
    }
  }
  return { arcs, end };
}

/** The ball as ThreadBall.vue draws it, in a square of 400. */
export const BALL = ball(200, 200, 196);
