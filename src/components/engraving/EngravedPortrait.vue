<!--
  The portrait as an engraving (engrave.js), printed line by line from the top when the page
  opens. The box needs a width; the height follows, or is cut where the box ends if it has one.
  `paper` fills the figure under the lines, so that nothing behind it shows through.
-->
<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue';
import silhouette from '../../assets/team/jakub-smooth.webp';
import tones from '../../assets/h13/ryt.webp';
import { engrave, loadTones } from './engrave';

const props = defineProps({
  ink: { type: String, required: true },
  foil: { type: String, required: true },
  label: { type: String, required: true },
  negative: Boolean,
  seconds: { type: Number, default: 1.5 },
});

const box = ref(null);
const canvas = ref(null);
let map = null;
let frame = 0;
let timer = 0;
let observer = null;
let drawnAt = '';

function print(seconds) {
  const { clientWidth: width, clientHeight: height } = box.value;
  const scale = Math.min(window.devicePixelRatio || 1, 2.5);
  const size = `${width}x${height}x${scale}`;
  if (!map || !width || size === drawnAt) return;
  drawnAt = size;
  cancelAnimationFrame(frame);

  // A new size is drawn aside and put in place whole; only the first print is shown line by line.
  const sheet = seconds ? canvas.value : document.createElement('canvas');
  sheet.width = Math.round(width * scale);
  sheet.height = Math.round(height * scale);
  const ctx = sheet.getContext('2d');
  ctx.scale(scale, scale);
  const pitch = Math.max(width / 165, 3.2 / Math.min(scale, 1.6)); // fine lines, but never finer than the screen
  const lines = engrave(ctx, map, { width, height, pitch, scale, ink: props.ink, foil: props.foil, negative: props.negative });

  let start = 0;
  const next = (now) => {
    start ||= now;
    const until = seconds ? ((now - start) / 1000 / seconds) * height : Infinity;
    const stop = performance.now() + 9; // leaves the rest of the frame to the page
    let line;
    do line = lines.next();
    while (!line.done && line.value < until && performance.now() < stop);
    if (!line.done) {
      frame = requestAnimationFrame(next);
    } else if (sheet !== canvas.value) {
      canvas.value.width = sheet.width;
      canvas.value.height = sheet.height;
      canvas.value.getContext('2d').drawImage(sheet, 0, 0);
    }
  };
  frame = requestAnimationFrame(next);
}

onMounted(async () => {
  map = await loadTones(tones);
  if (!box.value) return; // left the page in the meantime
  print(window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : props.seconds);
  observer = new ResizeObserver(() => {
    clearTimeout(timer);
    timer = setTimeout(() => print(0), 120);
  });
  observer.observe(box.value);
});
onBeforeUnmount(() => {
  cancelAnimationFrame(frame);
  clearTimeout(timer);
  observer?.disconnect();
});
</script>

<template>
  <div ref="box" class="engraved" role="img" :aria-label="label">
    <span class="engraved-paper" :style="{ maskImage: `url(${silhouette})` }"></span>
    <canvas ref="canvas"></canvas>
  </div>
</template>

<style scoped>
.engraved {
  position: relative;
  overflow: hidden;
  aspect-ratio: 600 / 1026;
}
.engraved-paper {
  position: absolute;
  inset: 0 0 auto;
  aspect-ratio: 600 / 1026;
  background: var(--engraved-paper);
  mask-size: 100% 100%;
}
.engraved canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
</style>
