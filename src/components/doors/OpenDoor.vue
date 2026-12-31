<!--
  The opening of Przykład 10: a dark room and a door that opens when the page does. With the
  scroll one walks through it: the doorway grows until its light has filled the screen.

  Two texts lie one over the other. What is in the slot `dark` belongs to the room; what is in the
  slot `light` lies in the light and shows only where that has come. The default slot (the figure,
  the buttons) stands before both.

  The page places the doorway by CSS, as the box .opening; everything else is worked out from it.
  .stage--lit: the light has come half way; .stage--out: the room is out of sight.
-->
<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue';

const props = defineProps({ seconds: { type: Number, default: 1.7 } });

const scene = ref(null);
const stage = ref(null);
const opening = ref(null);
const light = ref(null);
const leaf = ref(null);
const knob = ref(null);

const WIDE = (104 / 180) * Math.PI; // how far the door stands open
const still = window.matchMedia('(prefers-reduced-motion: reduce)');
let angle = still.matches ? WIDE : 0;
let frame = 0;
let swing = 0;
let observer = null;

const polygon = (points) => `polygon(${points.map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join(',')})`;

function pose() {
  frame = 0;
  if (!scene.value) return;
  const { clientWidth: W, clientHeight: H } = stage.value;
  const { offsetLeft: x, offsetTop: y, offsetWidth: w, offsetHeight: h } = opening.value;
  const floor = y + h;
  const eye = { x: W / 2, y: y + h * 0.4 };
  const centre = { x: x + w / 2, y: eye.y };

  // how far one has walked: 0 in the room, 1 out in the light
  const { top, height } = scene.value.getBoundingClientRect();
  const way = still.matches || height <= H ? 0 : Math.min(1, Math.max(0, -top / ((height - H) * 0.84)));
  stage.value.style.setProperty('--way', way.toFixed(3));
  stage.value.classList.toggle('stage--lit', way > 0.42);
  stage.value.classList.toggle('stage--out', way === 1);
  const enough = 1.08 * Math.max(centre.x / (centre.x - x), (W - centre.x) / (x + w - centre.x), centre.y / (centre.y - y), (H - centre.y) / (floor - centre.y));
  const near = enough ** (way * way * (3 - 2 * way));
  const closer = ([a, b]) => [centre.x + (a - centre.x) * near, centre.y + (b - centre.y) * near];

  // the leaf turns round its hinge on the right, towards the room; seen from `far` away
  const far = w * 7.4;
  const at = (along, b) => {
    const f = far / (far - along * w * Math.sin(angle));
    return [eye.x + (x + w - along * w * Math.cos(angle) - eye.x) * f, eye.y + (b - eye.y) * f];
  };
  const edge = [at(1, y), at(1, floor)];
  leaf.value.style.clipPath = polygon([[x + w, y], edge[0], edge[1], [x + w, floor]].map(closer));
  const [kx, ky] = closer(at(0.88, y + h * 0.56));
  knob.value.style.transform = `translate(${kx.toFixed(1)}px, ${ky.toFixed(1)}px) scale(${(near * Math.max(0.16, Math.abs(Math.cos(angle)))).toFixed(3)}, ${near.toFixed(3)})`;

  // sunlight on the floor falls to the left, as wide as the gap
  const gap = Math.max(x, Math.min(x + w, edge[1][0]));
  const deep = H - floor + 4; // a little past the edge, which may lie between two pixels
  light.value.style.clipPath = polygon([[x, y], [x + w, y], [x + w, floor], [gap, floor], [gap - deep * 0.55, floor + deep], [x - deep * 2.9 * ((gap - x) / w), floor + deep], [x, floor]].map(closer));
  light.value.style.setProperty('--drift', `${(way * -9).toFixed(2)}%`);
}
function follow() {
  frame ||= requestAnimationFrame(pose);
}

function open(start) {
  const run = (now) => {
    const t = Math.min(1, (now - start) / 1000 / props.seconds);
    angle = WIDE * (1 - (1 - t) ** 3);
    pose();
    if (t < 1) swing = requestAnimationFrame(run);
  };
  swing = requestAnimationFrame(run);
}

onMounted(() => {
  pose();
  if (!still.matches) open(performance.now() + 250);
  observer = new ResizeObserver(follow);
  observer.observe(stage.value);
  window.addEventListener('scroll', follow, { passive: true });
});
onBeforeUnmount(() => {
  cancelAnimationFrame(frame);
  cancelAnimationFrame(swing);
  observer?.disconnect();
  window.removeEventListener('scroll', follow);
});
</script>

<template>
  <div ref="scene" class="scene">
    <div ref="stage" class="stage">
      <slot name="dark" />
      <span ref="opening" class="opening" aria-hidden="true"></span>
      <div ref="light" class="light"><slot name="light" /></div>
      <span ref="leaf" class="leaf" aria-hidden="true"></span>
      <span ref="knob" class="knob" aria-hidden="true"></span>
      <slot />
    </div>
  </div>
</template>

<style scoped>
.stage {
  position: sticky;
  top: -1px; /* a pixel over the edges: the page may stop between two */
  height: 100%;
  overflow: hidden;
}
.opening {
  position: absolute;
  visibility: hidden;
}
.light,
.leaf {
  position: absolute;
  inset: 0;
}
.leaf {
  background: var(--door);
}
.knob {
  position: absolute;
  top: -11px;
  left: -11px;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: var(--room);
}
</style>
