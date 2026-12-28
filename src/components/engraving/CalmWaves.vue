<!--
  Engraved waves that calm down: thick and restless at the top, thinner, flatter and further apart
  below, until only paper is left. They settle as the page is scrolled to them (Przykład 13).
-->
<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue';

const props = defineProps({ color: { type: String, required: true } });
const canvas = ref(null);
const still = window.matchMedia('(prefers-reduced-motion: reduce)');
let ctx = null;
let width = 0;
let height = 0;
let scale = 1;
let frame = 0;
let observer = null;
let shown = -1;

function size() {
  const el = canvas.value;
  if (!el.clientWidth) return;
  width = el.clientWidth;
  height = el.clientHeight;
  scale = Math.min(window.devicePixelRatio || 1, 2);
  el.width = Math.round(width * scale);
  el.height = Math.round(height * scale);
  ctx = el.getContext('2d');
  shown = -1;
  draw();
}

function draw() {
  frame = 0;
  if (!ctx) return;
  // 1 while the waves come up from the bottom of the screen, 0 once they are at its middle
  const { top } = canvas.value.getBoundingClientRect();
  const noise = still.matches ? 0 : Math.min(1, Math.max(0, (top + height * 0.35) / window.innerHeight));
  if (noise === shown) return;
  shown = noise;

  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = props.color;
  const long = Math.max(width, 900) / 1440;
  let gap = 7 * long ** 0.5;
  let y = 0;
  while (y < height) {
    const t = y / height; // 0 at the top edge, 1 where the paper is blank
    const calm = (1 - t) ** 1.7;
    const swing = calm * height * (0.05 + 0.16 * noise);
    const thick = gap * Math.max(0.05, 1.12 * (1 - t) ** 1.35);
    const drift = noise * 5;
    const wave = (x) =>
      y +
      swing *
        (0.55 * Math.sin((x / 190) / long + y / 60 + drift) +
          0.3 * Math.sin((x / 83) / long - y / 34 - drift * 1.7) +
          0.15 * Math.sin((x / 37) / long + y / 21 + drift * 2.3) * (0.4 + noise));
    ctx.beginPath();
    if (y) {
      for (let x = 0; x <= width + 6; x += 6) ctx.lineTo(x, wave(x) - thick / 2);
    } else {
      ctx.moveTo(0, -1); // the first one hangs from the dark section above
      ctx.lineTo(width + 6, -1);
    }
    for (let x = width + 6; x >= -6; x -= 6) ctx.lineTo(x, Math.max(0, wave(x) + thick / 2 + (y ? 0 : swing)));
    ctx.fill();
    gap *= 1.028;
    y += gap;
  }
}
function onScroll() {
  frame ||= requestAnimationFrame(draw);
}
onMounted(() => {
  observer = new ResizeObserver(size);
  observer.observe(canvas.value);
  window.addEventListener('scroll', onScroll, { passive: true });
});
onBeforeUnmount(() => {
  cancelAnimationFrame(frame);
  observer?.disconnect();
  window.removeEventListener('scroll', onScroll);
});
</script>

<template>
  <canvas ref="canvas" class="waves" aria-hidden="true"></canvas>
</template>

<style scoped>
.waves {
  display: block;
  width: 100%;
}
</style>
