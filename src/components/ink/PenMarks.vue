<!--
  Pen marks over a text: words circled or underlined by hand, each with an arrow to its note.
  Lies over its parent, which must be position: relative, and is drawn stroke by stroke.

  `marks`: { word, note, kind, on } with the elements of the word and of its note, the kind
  'loop', 'lines' or 'wave', and whether it has been drawn yet. A word broken over two lines is
  always underlined.
-->
<script setup>
import { onBeforeUnmount, onMounted, ref, shallowRef, useId } from 'vue';
import { chain, line, loop, path, stroke, wave } from './ink';

const props = defineProps({ marks: { type: Array, required: true } });

const id = useId();
const svg = ref(null);
const size = ref({ width: 0, height: 0 });
const drawn = shallowRef([]); // for each mark its strokes: { outline, spine, box, delay, time }
let observer = null;

function draw() {
  const root = svg.value?.parentElement;
  if (!root) return;
  const base = root.getBoundingClientRect();
  size.value = { width: root.clientWidth, height: root.clientHeight };
  const place = (r) => ({ x: r.left - base.left, y: r.top - base.top, w: r.width, h: r.height });

  drawn.value = props.marks.map(({ word, note, kind }, i) => {
    const seed = i * 17 + 3;
    const rows = [...word.getClientRects()].map(place);
    const em = parseFloat(getComputedStyle(word).fontSize);
    const pen = Math.max(2, em * 0.066);
    const strokes = [];
    let delay = 0;
    const add = (points, time, options) => {
      const xs = points.map((p) => p[0]);
      const ys = points.map((p) => p[1]);
      const pad = 12;
      const box = { x: Math.min(...xs) - pad, y: Math.min(...ys) - pad };
      box.width = Math.max(...xs) + pad - box.x;
      box.height = Math.max(...ys) + pad - box.y;
      strokes.push({ outline: stroke(points, { width: pen, seed: seed + strokes.length * 5, ...options }), spine: path(points), box, delay, time });
      delay += time * 0.92;
    };

    if (kind === 'loop' && rows.length === 1) {
      const [{ x, y, w, h }] = rows;
      // a long phrase leaves less room for a slant, and for the end to stray from the start
      const tilt = -Math.min(0.03, (em * 0.12) / w);
      const drift = Math.min(0.05, (em * 0.3) / w);
      add(loop(x + w / 2, y + h * 0.54, w / 2 + em * 0.33, em * 0.7, { from: -2.3 - i * 0.1, drift, tilt, full: 2.9 }), 0.7, { tremble: 1.5 });
    } else if (kind === 'wave' && rows.length === 1) {
      const [{ x, y, w, h }] = rows;
      add(wave(x - 3, y + h * 0.5 + em * 0.56, x + w + 5, em * 0.065, em * 1.05), 0.5);
    } else {
      for (const { x, y, w, h } of rows) add(line(x - 4, y + h * 0.5 + em * 0.52, x + w + 7, y + h * 0.5 + em * 0.49, em * 0.07), 0.35, { width: pen * 1.15 });
      const { x, y, w, h } = rows.at(-1);
      if (kind === 'lines') add(line(x + w * 0.2, y + h * 0.5 + em * 0.66, x + w * 0.84, y + h * 0.5 + em * 0.63, em * 0.04), 0.25, { width: pen * 0.7 });
    }

    // the arrow: from the end of that line across to a note in the margin, or a hook down to one below
    const last = rows.at(-1);
    const text = document.createRange();
    text.selectNodeContents(word.parentElement);
    const beside = [...text.getClientRects()].map(place).filter((r) => r.y < last.y + last.h / 2 && r.y + r.h > last.y + last.h / 2);
    const end = Math.max(...beside.map((r) => r.x + r.w));
    const below = place(word.parentElement.getBoundingClientRect());
    const to = place(note.getBoundingClientRect());
    const high = parseFloat(getComputedStyle(note).lineHeight);
    const margin = to.x > end + 40;
    const tip = margin ? [to.x - 16, to.y + high * 0.55] : [to.x - 9, to.y + high * 0.55];
    const from = margin ? [end + em * 0.5, last.y + last.h * 0.42] : [below.x + 7, below.y + below.h + 3];
    const shaft = margin ? line(...from, ...tip, -Math.min(26, (tip[0] - from[0]) * 0.12)) : chain([from, [from[0] - 1, tip[1] - 4, from[0] + 5, tip[1] + 1, ...tip]]);
    delay += 0.08;
    add(shaft, 0.32, { width: pen * 0.86, end: 0.1, thin: 0.4 });
    const back = shaft.at(-Math.min(6, shaft.length));
    const angle = Math.atan2(tip[1] - back[1], tip[0] - back[0]);
    for (const side of [2.55, -2.6]) {
      const long = margin ? 16 : 11;
      add(line(...tip, tip[0] + Math.cos(angle + side) * long, tip[1] + Math.sin(angle + side) * long, 1), 0.1, { width: pen * 0.8, end: 0.5, tremble: 0.4 });
    }
    return strokes;
  });
}

onMounted(() => {
  document.fonts.ready.then(draw);
  observer = new ResizeObserver(draw);
  observer.observe(svg.value.parentElement);
});
onBeforeUnmount(() => observer?.disconnect());
</script>

<template>
  <svg ref="svg" class="pen" :width="size.width" :height="size.height" aria-hidden="true">
    <template v-for="(strokes, i) in drawn" :key="i">
      <g v-for="(s, j) in strokes" :key="j" :class="{ on: marks[i].on }" :style="{ '--delay': `${s.delay.toFixed(2)}s`, '--time': `${s.time}s` }">
        <mask :id="`${id}-${i}-${j}`" maskUnits="userSpaceOnUse" v-bind="s.box"><path :d="s.spine" pathLength="1" /></mask>
        <path :d="s.outline" :mask="`url(#${id}-${i}-${j})`" />
      </g>
    </template>
  </svg>
</template>

<style scoped>
.pen {
  position: absolute;
  top: 0;
  left: 0;
  overflow: visible;
  fill: var(--pen);
  pointer-events: none;
}
mask path {
  fill: none;
  stroke: #fff;
  stroke-width: 16;
  stroke-linecap: round;
  stroke-dasharray: 1 2;
  stroke-dashoffset: 1.1; /* a round cap would show at 1 */
}
.on mask path {
  stroke-dashoffset: 0;
  transition: stroke-dashoffset var(--time) cubic-bezier(0.45, 0.1, 0.4, 1) var(--delay);
}
@media (prefers-reduced-motion: reduce) {
  mask path {
    stroke-dashoffset: 0;
  }
  .on mask path {
    transition: none;
  }
}
</style>
