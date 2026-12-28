/*
  Pinstripes for the robe in the portrait of Jakub Pyszyński, as a tailor would lay them: down the
  body, and along each arm from the cuff to the shoulder. Everything is in pixels of the portrait
  (1110 x 1898). The cloth itself (no collar, cuffs, żabot, hands) comes from toga-maska.webp; the
  outlines in PARTS only keep the stripes of one part of the robe off the next.
*/
export const WIDTH = 1110;
export const HEIGHT = 1898;

const GAP = 26; // between stripes on the body

/** Outlines of the parts, for clip paths. They meet at the armholes. */
export const PARTS = {
  body: 'M183 600V850L204 900 208 1000 214 1100 236 1200 252 1300 276 1400 300 1500 150 1600V1898H960V1530L920 1690 700 1500 600 1350 640 1320 720 1262 742 1210 757 1140 796 1060 789 950V840L800 760 850 600Z',
  left: 'M205 600 183 760V850L204 900 208 1000 214 1100 236 1200 252 1300 276 1400 300 1500 0 1560V600Z',
  right: 'M905 590 840 690 800 760 789 840V950L796 1060 757 1140 742 1210 720 1262 640 1320 600 1350 700 1500 920 1700 1110 1500V560Z',
};

// Both edges of each arm, from above the shoulder down to the cuff; its stripes run between them.
const ARMS = {
  left: {
    outer: [[70, 560], [78, 700], [72, 850], [56, 1000], [44, 1090], [58, 1240], [92, 1370], [132, 1490]],
    inner: [[222, 560], [208, 700], [190, 840], [208, 960], [216, 1100], [240, 1220], [262, 1320], [304, 1392]],
    count: 7,
  },
  right: {
    outer: [[1010, 560], [1030, 690], [1058, 830], [1064, 1000], [1046, 1200], [1008, 1360], [966, 1510], [912, 1676]],
    inner: [[780, 560], [786, 700], [790, 840], [792, 950], [796, 1050], [762, 1140], [738, 1235], [668, 1306], [604, 1346]],
    count: 11,
  },
};

const mix = (a, b, t) => a + (b - a) * t;
const between = (p, q, t) => [mix(p[0], q[0], t), mix(p[1], q[1], t)];

/** Distance from the start of a line of points to each of its points. */
function distances(points) {
  const at = [0];
  for (let i = 1; i < points.length; i++) at.push(at[i - 1] + Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]));
  return at;
}

/** The same line with `count` points, evenly spaced. */
function even(points, count) {
  const at = distances(points);
  let i = 1;
  return Array.from({ length: count }, (_, k) => {
    const want = (at.at(-1) * k) / (count - 1);
    while (i < at.length - 1 && at[i] < want) i += 1;
    return between(points[i - 1], points[i], (want - at[i - 1]) / (at[i] - at[i - 1]));
  });
}

/** A smooth SVG path through the points (Catmull-Rom). */
function smooth(points) {
  const n = (v) => +v.toFixed(1);
  let d = `M${n(points[0][0])} ${n(points[0][1])}`;
  for (let i = 0; i < points.length - 1; i++) {
    const [a, b, c, e] = [points[i - 1] ?? points[i], points[i], points[i + 1], points[i + 2] ?? points[i + 1]];
    d += `C${[b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6, c[0], c[1]].map(n).join(' ')}`;
  }
  return d;
}

/** All stripes: `part` (key of PARTS), `points`, the path `d` and its `length`. */
export function stripes() {
  const all = [];
  const add = (part, points) => all.push({ part, points, d: smooth(points), length: distances(points).at(-1) });

  // The folds of the body lean towards the hands; so do the stripes.
  for (let x = 196; x <= 794; x += GAP) {
    const lean = (x - 500) / 300;
    add('body', [[x, 690], [x, 860], [x - lean * 8, 1050], [x - lean * 22, 1250], [x - lean * 34, 1450], [x - lean * 40, 1700], [x - lean * 44, 1905]]);
  }
  for (let x = 820; x <= 960; x += GAP) add('body', [[x, 1500], [x - 4, 1700], [x - 8, 1905]]);

  for (const [part, { outer, inner, count }] of Object.entries(ARMS)) {
    const a = even(outer, 16);
    const b = even(inner, 16);
    for (let k = 0; k < count; k++) add(part, a.map((p, i) => between(p, b[i], (k + 0.5) / count)).reverse());
  }
  return all;
}

/** The place on the stripes nearest to a point: the stripe's index and how far along it. */
export function nearest(all, [x, y]) {
  let best = { away: Infinity };
  all.forEach(({ points }, index) => {
    const at = distances(points);
    for (let i = 1; i < points.length; i++) {
      const [[ax, ay], [bx, by]] = [points[i - 1], points[i]];
      const t = Math.min(1, Math.max(0, ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2)));
      const [px, py] = [mix(ax, bx, t), mix(ay, by, t)];
      const away = Math.hypot(x - px, y - py);
      if (away < best.away) best = { away, index, along: mix(at[i - 1], at[i], t), point: [px, py] };
    }
  });
  return best;
}
