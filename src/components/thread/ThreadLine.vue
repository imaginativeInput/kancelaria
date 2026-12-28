<!--
  One stretch of the red thread of Przykład 7: a drawing behind the content of its parent, which
  must be positioned. The thread is laid out from the real positions of the elements it passes, so
  it is measured again whenever the parent changes size.

    <ThreadLine :build="heroThread" :seconds="2.6" />

  build(box, at)  returns the thread (see geometry.js: draw). `box` is { w, h } of the parent,
                  `at(element)` gives { x, y, w, h, cx, cy, right, bottom } inside the parent.
                  Return null to draw nothing.
  seconds         how long the thread takes to appear, once it has come into view; 0 = at once.
  delay           seconds to wait before that.
-->
<script setup>
import { computed, onBeforeUnmount, onMounted, ref, shallowRef, useId } from 'vue';
import { useInView } from '../../composables/useInView';
import { crossings } from './geometry';

const props = defineProps({
  build: { type: Function, required: true },
  seconds: { type: Number, default: 1.6 },
  delay: { type: Number, default: 0 },
});

const id = useId();
const svg = ref(null);
const line = shallowRef(null);
const seen = useInView(svg, '-15%');
const style = computed(() => ({ '--thread-time': `${props.seconds}s`, '--thread-delay': `${props.delay}s` }));

function measure() {
  const parent = svg.value?.parentElement;
  if (!parent) return;
  const box = parent.getBoundingClientRect();
  if (!box.width || !box.height) return;
  const at = (element) => {
    const r = element.getBoundingClientRect();
    const [x, y] = [r.left - box.left, r.top - box.top];
    return { x, y, w: r.width, h: r.height, cx: x + r.width / 2, cy: y + r.height / 2, right: x + r.width, bottom: y + r.height };
  };
  const thread = props.build({ w: box.width, h: box.height }, at);
  line.value = thread && { d: thread.d, over: crossings(thread, 8), w: Math.ceil(box.width), h: Math.ceil(box.height) };
}

let observer = null;
onMounted(async () => {
  await document.fonts.ready; // the thread hangs on letters
  if (!svg.value) return;
  observer = new ResizeObserver(measure);
  observer.observe(svg.value.parentElement);
});
onBeforeUnmount(() => observer?.disconnect());
</script>

<template>
  <svg ref="svg" class="thread" :class="{ 'is-seen': seen && line }" :style="style" aria-hidden="true">
    <template v-if="line">
      <!-- where the thread crosses itself, the strand below stops short of the strand on top -->
      <mask v-if="line.over" :id="id" maskUnits="userSpaceOnUse" x="0" y="0" :width="line.w" :height="line.h">
        <rect :width="line.w" :height="line.h" fill="#fff" />
        <path :d="line.over" class="gap" />
        <path :d="line.over" class="top" />
      </mask>
      <path :d="line.d" class="strand" pathLength="1" :mask="line.over ? `url(#${id})` : undefined" />
    </template>
  </svg>
</template>

<style scoped>
.thread {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  fill: none;
  stroke-linecap: round;
  stroke-linejoin: round;
  pointer-events: none;
}
.strand {
  stroke: var(--thread, currentColor);
  stroke-width: var(--thread-width, 3px);
  stroke-dasharray: 1 1.01;
  visibility: hidden;
}
.is-seen .strand {
  visibility: visible;
  animation: draw var(--thread-time) cubic-bezier(0.45, 0, 0.3, 1) var(--thread-delay) backwards;
}
@keyframes draw {
  from {
    stroke-dashoffset: 1.005;
  }
}
.gap {
  stroke: #000;
  stroke-width: calc(var(--thread-width, 3px) * 3.6);
  stroke-linecap: butt;
}
.top {
  stroke: #fff;
  stroke-width: calc(var(--thread-width, 3px) + 1px);
}
@media (prefers-reduced-motion: reduce) {
  .strand,
  .is-seen .strand {
    stroke-dasharray: none;
    visibility: visible;
    animation: none;
  }
}
</style>
