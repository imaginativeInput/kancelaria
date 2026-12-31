<!--
  The portrait of Jakub Pyszyński in a pinstriped robe. From afar pinstripes, up close small print:
  every stripe is a line of the Polish Civil Code (code.js), real text drawn over the photo. A
  magnifying glass rests on a marked phrase, follows the mouse or a finger over the robe, and
  glides back when the mouse leaves.

    <PrintedRobe alt="Adwokat Jakub Pyszyński w todze" />

  The size comes from outside: give the component a width or a height, the rest follows. The page
  sets CSS custom properties: --print (colour of the letters), --marker and --marker-ink (marked
  phrases, rim of the glass), --robe-fade (how far up from its lower edge the figure dissolves,
  default 0), and loads the Redaction typeface (assets/h9/fonts).

  The print and the glass are decoration, hidden from screen readers; nothing on the page depends
  on them. Until the typeface is there, only the photo shows.
-->
<script setup>
import { computed, onBeforeUnmount, onMounted, reactive, ref, shallowRef, useId } from 'vue';
import mask from '../../assets/h9/toga-maska.webp';
import portrait from '../../assets/team/jakub-smooth.webp';
import { CODE } from './code';
import { HEIGHT, PARTS, WIDTH, nearest, stripes } from './stripes';

defineProps({
  alt: { type: String, default: '' },
  lens: { type: Boolean, default: true },
});

const SIZE = 11; // letters on the robe, in px of the portrait
const VIEW = 128; // how much of the robe the glass shows, in px of the portrait

// Marked phrases and where they lie on the robe (px of the portrait). Each must stand in CODE.
// The glass rests on the first one.
const MARKS = [
  { phrase: 'na korzyść konsumenta', at: [842, 1388] },
  { phrase: 'nie wiążą go', at: [128, 1010] },
  { phrase: 'zgodny zamiar stron', at: [446, 1230] },
];

// Outline of the part of the robe the glass may visit.
const CLOTH = [[250, 640], [900, 606], [1010, 690], [1064, 880], [1050, 1240], [968, 1500], [945, 1898], [190, 1898], [120, 1490], [48, 1090], [130, 770]];

const id = useId();
const root = ref(null);
const lines = shallowRef(null);
const pos = reactive({ x: MARKS[0].at[0], y: MARKS[0].at[1] });
const live = ref(false); // the mouse leads the glass

/* Lays the code out on the stripes, one line after another; a stripe with a mark takes the text
   around its phrase, so that the phrase comes to lie in the right place. */
function lay() {
  const pen = document.createElement('canvas').getContext('2d');
  pen.font = `${SIZE * 10}px Redaction`;
  const width = (text) => pen.measureText(text).width / 10;
  const letter = width(CODE.slice(0, 2000)) / 2000;

  const all = stripes();
  const marked = new Map();
  for (const { phrase, at } of MARKS) {
    const { index, along, point } = nearest(all, at);
    marked.set(index, { phrase, from: Math.max(0, along - width(phrase) / 2), point });
  }

  let next = 0;
  const out = all.map(({ part, d, length }, index) => {
    const count = Math.ceil(length / letter) + 12;
    const mark = marked.get(index);
    if (!mark) {
      if (next + count > CODE.length) next = 0;
      next += count;
      return { part, d, text: CODE.slice(next - count, next) };
    }
    const start = CODE.indexOf(mark.phrase);
    const from = Math.max(0, start - Math.round(mark.from / letter));
    return {
      part,
      d,
      text: CODE.slice(from, from + count),
      shift: mark.from - width(CODE.slice(from, start)),
      mark: { phrase: mark.phrase, from: mark.from, length: width(mark.phrase) },
    };
  });
  return { out, rest: [...marked.values()][0].point };
}

const parts = computed(() => Object.keys(PARTS).map((part) => ({ part, lines: lines.value.map((line, i) => ({ ...line, i })).filter((line) => line.part === part) })));
const marks = computed(() => lines.value.map((line, i) => ({ ...line, i })).filter((line) => line.mark));

/* ── The glass ── */
let rest = MARKS[0].at;
let target = null;
let frame = 0;
let last = 0;

function step(now) {
  const t = 1 - Math.exp(-Math.min(now - last, 50) / 70); // the same pace at any frame rate
  last = now;
  pos.x += (target[0] - pos.x) * t;
  pos.y += (target[1] - pos.y) * t;
  if (Math.hypot(target[0] - pos.x, target[1] - pos.y) < 0.4) {
    [pos.x, pos.y] = target;
    frame = 0;
  } else {
    frame = requestAnimationFrame(step);
  }
}

function glide(to) {
  target = to;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    [pos.x, pos.y] = to;
  } else if (!frame) {
    last = performance.now();
    frame = requestAnimationFrame(step);
  }
}

function onCloth([x, y]) {
  let inside = false;
  CLOTH.forEach(([ax, ay], i) => {
    const [bx, by] = CLOTH.at(i - 1);
    if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) inside = !inside;
  });
  return inside;
}

function lead(event) {
  if (!lines.value) return;
  const box = root.value.getBoundingClientRect();
  const point = [((event.clientX - box.left) / box.width) * WIDTH, ((event.clientY - box.top) / box.height) * HEIGHT];
  const mouse = event.pointerType === 'mouse';
  if (onCloth(point)) {
    live.value = mouse;
    glide(point);
  } else if (mouse) {
    release();
  }
}
function release() {
  if (!live.value) return;
  live.value = false;
  glide(rest);
}

onMounted(async () => {
  await document.fonts.load(`${SIZE}px Redaction`, 'aż').catch(() => {});
  if (!root.value) return; // the page was left meanwhile
  const { out, rest: point } = lay();
  rest = point;
  [pos.x, pos.y] = point;
  lines.value = out;
});
onBeforeUnmount(() => cancelAnimationFrame(frame));
</script>

<template>
  <div ref="root" class="robe" :class="{ 'robe--live': live }" @pointermove="lead" @pointerdown="lead" @pointerleave="release">
    <img class="robe-photo" :src="portrait" :width="WIDTH" :height="HEIGHT" :alt="alt" fetchpriority="high" draggable="false" />
    <template v-if="lines">
      <svg class="robe-print" :viewBox="`0 0 ${WIDTH} ${HEIGHT}`" aria-hidden="true">
        <defs>
          <mask :id="`${id}-cloth`" class="robe-mask"><image :href="mask" :width="WIDTH" :height="HEIGHT" /></mask>
          <clipPath v-for="(outline, part) in PARTS" :id="`${id}-${part}`" :key="part"><path :d="outline" /></clipPath>
          <path v-for="(line, i) in lines" :id="`${id}-${i}`" :key="i" :d="line.d" />
        </defs>
        <g :id="`${id}-print`" class="robe-letters" :font-size="SIZE">
          <g :mask="`url(#${id}-cloth)`">
            <g v-for="group in parts" :key="group.part" :clip-path="`url(#${id}-${group.part})`">
              <text v-for="line in group.lines" :key="line.i" dy="3"><textPath :href="`#${id}-${line.i}`" :startOffset="line.shift ?? 0">{{ line.text }}</textPath></text>
            </g>
          </g>
          <g v-for="{ i, d, mark } in marks" :key="i" class="robe-mark">
            <path :d="d" :stroke-dasharray="`0 ${mark.from - 3} ${mark.length + 6} 9999`" :stroke-width="SIZE * 1.45" />
            <text dy="3"><textPath :href="`#${id}-${i}`" :startOffset="mark.from">{{ mark.phrase }}</textPath></text>
          </g>
        </g>
      </svg>
      <div v-if="lens" class="robe-glass" aria-hidden="true" :style="{ left: `${(pos.x / WIDTH) * 100}%`, top: `${(pos.y / HEIGHT) * 100}%` }">
        <!-- the whole robe, enlarged, pushed under the glass: moving a drawn layer is cheap, drawing it anew is not -->
        <svg :viewBox="`0 0 ${WIDTH} ${HEIGHT}`" :style="{ width: `${(WIDTH / VIEW) * 100}%`, transform: `translate(${(-pos.x / WIDTH) * 100}%, ${(-pos.y / HEIGHT) * 100}%)` }">
          <image :href="portrait" :width="WIDTH" :height="HEIGHT" />
          <use :href="`#${id}-print`" />
        </svg>
      </div>
    </template>
  </div>
</template>

<style scoped>
.robe {
  position: relative;
  aspect-ratio: 1110 / 1898;
  font-family: Redaction, Georgia, serif;
  touch-action: pan-y; /* a finger moving sideways leads the glass, up and down scrolls the page */
}
.robe-photo,
.robe-print {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
}
.robe-photo,
.robe-print {
  -webkit-mask-image: linear-gradient(to top, transparent, #000 var(--robe-fade, 0px));
  mask-image: linear-gradient(to top, transparent, #000 var(--robe-fade, 0px));
}
.robe-print {
  pointer-events: none;
  animation: robe-in 0.5s ease both;
}
.robe-mask {
  mask-type: alpha;
}
.robe-letters {
  fill: var(--print, #fff);
  white-space: pre;
}
.robe-mark {
  fill: var(--marker-ink, #000);
}
.robe-mark path {
  fill: none;
  stroke: var(--marker, #ff0);
}
.robe-glass {
  position: absolute;
  width: max(44%, 150px);
  aspect-ratio: 1;
  border-radius: 50%;
  overflow: hidden;
  background: #141414;
  box-shadow: 0 0 0 6px var(--marker, #ff0), 0 22px 44px rgba(0, 0, 0, 0.38);
  translate: -50% -50%;
  will-change: left, top;
  pointer-events: none;
  animation: robe-glass-in 0.6s cubic-bezier(0.2, 0.9, 0.3, 1.2) 0.7s backwards;
}
.robe-glass svg {
  position: absolute;
  top: 50%;
  left: 50%;
  aspect-ratio: 1110 / 1898;
  will-change: transform;
}
.robe--live {
  cursor: none;
}
@keyframes robe-in {
  from {
    opacity: 0;
  }
}
@keyframes robe-glass-in {
  from {
    opacity: 0;
    transform: scale(0.4);
  }
}
@media (prefers-reduced-motion: reduce) {
  .robe-print,
  .robe-glass {
    animation: none;
  }
}
</style>
