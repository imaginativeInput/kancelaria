<!--
  The wheel of fortune in guilloché (guilloche.js). Fills its box, which should be square. Its
  thousands of lines are drawn only after the page has painted, so that the text does not wait for
  them; then the canvas gets the class `guilloche--drawn`.
-->
<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { wheel } from './guilloche';

const props = defineProps({
  color: { type: String, required: true },
  line: { type: Number, default: 1 }, // px
  spokes: { type: Number, default: 8 },
  turn: { type: Number, default: 0 }, // of the first spoke, in degrees
  swell: { type: Number, default: 0.05 }, // half the width of a spoke, in shares of the radius
  twists: { type: Number, default: 3 },
  wait: { type: Number, default: 0 }, // ms before it is drawn, unless it comes into view sooner
});

const canvas = ref(null);
const drawn = ref(false);
const MOST = 2600; // device pixels along one side: enough for a wide screen, still light on a phone
let resized = null;
let near = null;
let frame = 0;
let timer = 0;
let size = 0;

function draw() {
  const el = canvas.value;
  const width = el?.clientWidth;
  if (!(width > 20) || width === size) return; // not laid out yet, or already drawn
  size = width;
  const scale = Math.min(window.devicePixelRatio || 1, 2, MOST / width);
  el.width = el.height = Math.round(width * scale);
  const ctx = el.getContext('2d');
  ctx.scale(el.width / width, el.width / width);
  ctx.translate(width / 2, width / 2);
  wheel(ctx, width / 2 - props.line, { ...props, turn: (props.turn / 180) * Math.PI });
  drawn.value = true;
}

function begin() {
  if (resized) return;
  clearTimeout(timer);
  near.disconnect();
  resized = new ResizeObserver(draw); // calls draw at once, and again when the size changes
  resized.observe(canvas.value);
}

onMounted(() => {
  near = new IntersectionObserver(([entry]) => entry.isIntersecting && begin(), { rootMargin: '25%' });
  frame = requestAnimationFrame(() => {
    timer = setTimeout(() => {
      if (!props.wait) return begin();
      near.observe(canvas.value);
      timer = setTimeout(begin, props.wait);
    });
  });
});
onBeforeUnmount(() => {
  cancelAnimationFrame(frame);
  clearTimeout(timer);
  near?.disconnect();
  resized?.disconnect();
});
</script>

<template>
  <canvas ref="canvas" class="guilloche" :class="{ 'guilloche--drawn': drawn }" aria-hidden="true"></canvas>
</template>

<style scoped>
.guilloche {
  display: block;
  width: 100%;
  aspect-ratio: 1;
}
</style>
