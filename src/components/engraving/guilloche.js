/*
  Guilloché: the fine curves that rose engines cut into watches and banknotes. A wheel of them for
  Przykład 13, drawn round 0, 0.
*/
const TAU = Math.PI * 2;

/** A ring of `lines` waves that cross one another like a plait. */
function plait(path, radius, swing, waves, lines, dense = 1) {
  const steps = Math.ceil(waves * 22 * dense);
  for (let k = 0; k < lines; k++) {
    const phase = (k / lines) * TAU;
    for (let i = 0; i <= steps; i++) {
      const a = (i / steps) * TAU;
      const r = radius + swing * Math.sin(waves * a + phase);
      path[i ? 'lineTo' : 'moveTo'](r * Math.cos(a), r * Math.sin(a));
    }
  }
}

/** A spoke at `angle`, plaited as well: turned like a baluster, thin at both ends. */
function spoke(path, angle, from, to, swing, waves, lines) {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  const steps = Math.ceil(waves * 24);
  for (let k = 0; k < lines; k++) {
    const phase = (k / lines) * TAU;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const r = from + (to - from) * t;
      const belly = 0.2 + 0.8 * Math.sin(Math.PI * t) ** 2;
      const off = swing * belly * Math.sin(waves * TAU * t + phase);
      path[i ? 'lineTo' : 'moveTo'](r * c - off * s, r * s + off * c);
    }
  }
}

/**
 * The wheel of fortune with radius `R`.
 *   color, line    colour and width of the lines
 *   spokes         how many; the first one points to `turn` (0 is to the right)
 */
export function wheel(ctx, R, { color, line = 1, spokes = 8, turn = 0, swell = 0.05, twists = 3 }) {
  const path = new Path2D();
  plait(path, R * 0.94, R * 0.052, 60, 12);
  plait(path, R * 0.845, R * 0.026, 90, 6);
  for (let i = 0; i < spokes; i++) spoke(path, turn + (i / spokes) * TAU, R * 0.225, R * 0.819, R * swell, twists, 10);
  plait(path, R * 0.19, R * 0.036, 20, 10);
  plait(path, R * 0.115, R * 0.026, 14, 7);
  for (const r of [0.995, 0.885, 0.874, 0.819, 0.228, 0.148]) {
    path.moveTo(R * r, 0);
    path.arc(0, 0, R * r, 0, TAU);
  }
  ctx.strokeStyle = color;
  ctx.lineWidth = line;
  ctx.stroke(path);
}
