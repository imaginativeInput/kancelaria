<!--
  Small drawings made of pen strokes (ink.js), drawn stroke by stroke once they come into view:
    cross      the mark that shows where to sign
    pen        a fountain pen, its nib at the lower left corner
    envelope   a closed letter with a seal
  Each stroke is [points, width, colour]: 0 the colour of the text, 1 --pen.
-->
<script setup>
import { computed, ref, useId } from 'vue';
import { useInView } from '../../composables/useInView';
import { chain, loop, path, stroke } from './ink';

const props = defineProps({
  name: { type: String, required: true },
  delay: { type: Number, default: 0.2 }, // seconds
});

const DRAWINGS = {
  cross: {
    box: [100, 84],
    strokes: [
      [chain([[14, 10], [38, 30, 66, 56, 88, 74]]), 8, 1],
      [chain([[84, 6], [62, 28, 34, 54, 10, 78]]), 7, 1],
    ],
  },
  envelope: {
    box: [210, 142],
    strokes: [
      [chain([[4, 10], [204, 4]]), 3.4, 0],
      [chain([[202, 2], [207, 133]]), 3.4, 0],
      [chain([[208, 131], [3, 136]]), 3.4, 0],
      [chain([[5, 138], [3, 7]]), 3.4, 0],
      [chain([[4, 9], [34, 37, 74, 71, 102, 81], [134, 67, 174, 31, 204, 5]]), 3.2, 0],
      [chain([[6, 135], [44, 101, 64, 85, 82, 71]]), 2.6, 0],
      [chain([[206, 131], [174, 101, 144, 83, 126, 71]]), 2.6, 0],
      [loop(103, 81, 16, 15, { turns: 1.75, drift: 0.34 }), 3.6, 1],
    ],
  },
  pen: {
    box: [400, 250],
    strokes: [
      // nib: two shoulders, the slit and its hole
      [chain([[4, 246], [20, 214, 34, 190, 58, 172]]), 3.4, 0],
      [chain([[4, 246], [38, 236, 64, 226, 84, 206]]), 3.4, 0],
      [chain([[8, 243], [24, 230, 38, 218, 50, 207]]), 2, 0],
      [loop(55, 203, 4.6, 4.6, { turns: 1.2 }), 2.4, 0],
      // collar
      [chain([[56, 170], [66, 178, 78, 192, 86, 208]]), 3.6, 0],
      [chain([[64, 163], [75, 171, 88, 187, 95, 202]]), 3, 0],
      // section and barrel
      [chain([[64, 163], [94, 137, 116, 120, 138, 106], [206, 62, 284, 22, 336, 6]]), 3.8, 0],
      [chain([[95, 202], [128, 184, 152, 168, 172, 152], [240, 108, 316, 66, 366, 44]]), 3.8, 0],
      // its rounded end
      [chain([[334, 7], [352, 2, 372, 26, 364, 45]]), 3.6, 0],
      // ring between section and barrel, and the clip
      [chain([[138, 105], [150, 114, 164, 134, 172, 153]]), 3.6, 0],
      [chain([[146, 100], [158, 109, 172, 129, 180, 148]]), 2.6, 0],
      [chain([[186, 98], [232, 70, 272, 48, 312, 34]]), 4.4, 1],
      // light along the barrel
      [chain([[196, 128], [240, 100, 292, 74, 338, 54]]), 1.8, 0],
    ],
  },
};

const id = useId();
const root = ref(null);
const seen = useInView(root, '-12%');
const drawing = computed(() => {
  const { box, strokes } = DRAWINGS[props.name];
  let at = props.delay;
  return {
    box: `0 0 ${box[0]} ${box[1]}`,
    strokes: strokes.map(([points, width, color], i) => {
      const long = points.reduce((sum, p, j) => sum + (j ? Math.hypot(p[0] - points[j - 1][0], p[1] - points[j - 1][1]) : 0), 0);
      const time = 0.08 + long / 900;
      const from = at;
      at += time;
      return {
        outline: stroke(points, { width, seed: i * 7 + 2, tremble: 1.1, thin: 0.3 }),
        spine: path(points),
        color: color ? 'var(--pen)' : 'currentColor',
        style: { '--delay': `${from.toFixed(2)}s`, '--time': `${time.toFixed(2)}s` },
      };
    }),
  };
});
</script>

<template>
  <svg ref="root" class="drawing" :class="{ on: seen }" :viewBox="drawing.box" aria-hidden="true">
    <g v-for="(s, i) in drawing.strokes" :key="i" :style="s.style">
      <mask :id="`${id}-${i}`" maskUnits="userSpaceOnUse" x="-20" y="-20" width="460" height="320"><path :d="s.spine" pathLength="1" /></mask>
      <path :d="s.outline" :fill="s.color" :mask="`url(#${id}-${i})`" />
    </g>
  </svg>
</template>

<style scoped>
.drawing {
  display: block;
  height: auto;
  overflow: visible;
}
mask path {
  fill: none;
  stroke: #fff;
  stroke-width: 14;
  stroke-linecap: round;
  stroke-dasharray: 1 1.2;
  stroke-dashoffset: 1.1;
}
.on mask path {
  stroke-dashoffset: 0;
  transition: stroke-dashoffset var(--time) linear var(--delay);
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
