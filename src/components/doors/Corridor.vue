<!--
  Rooms one behind the other, each a flat wall with a doorway through which the next is seen.
  Scrolling walks through them and out into the open, which is the default slot (Przykład 10).

  `rooms`: { text, wall, floor, ink, shine }, the last four being colours; `shine` is the light on
  the floor, which the last room does without. The page places the doorway with --l, --r, --t, --b
  and the point one walks towards with --vx, --vy, all in percent of the stage, and says with --deep
  how many times smaller the next room looks. --outside is the colour of the open.
-->
<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue';

const props = defineProps({ rooms: { type: Array, required: true } });

const scene = ref(null);
const REST = 0.3; // part of the way through a room in which one stands and reads
const still = window.matchMedia('(prefers-reduced-motion: reduce)');
let frame = 0;

function follow() {
  frame = 0;
  if (!scene.value || still.matches) return;
  const { top, height } = scene.value.getBoundingClientRect();
  const rooms = props.rooms.length;
  const way = Math.min(1, Math.max(0, -top / (height - window.innerHeight))) * (rooms + REST);
  const room = Math.min(rooms, Math.floor(way));
  const t = Math.min(1, Math.max(0, (way - room - REST) / (1 - REST)));
  const step = room + t * t * (3 - 2 * t);
  const deep = Number(getComputedStyle(scene.value).getPropertyValue('--deep'));
  for (const wall of scene.value.querySelectorAll('.wall')) {
    const near = deep ** (step - Number(wall.dataset.i));
    wall.style.setProperty('--s', near.toFixed(4));
    wall.style.visibility = near > deep * 0.995 ? 'hidden' : '';
  }
  // what waits outside is not yet legible through the last doorway
  scene.value.style.setProperty('--out', Math.min(1, Math.max(0, (step - rooms + 0.85) * 4)).toFixed(3));
}
function onScroll() {
  frame ||= requestAnimationFrame(follow);
}
onMounted(() => {
  follow();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
});
onBeforeUnmount(() => {
  cancelAnimationFrame(frame);
  window.removeEventListener('scroll', onScroll);
  window.removeEventListener('resize', onScroll);
});
</script>

<template>
  <div ref="scene" class="corridor" :style="{ '--rooms': rooms.length }">
    <div class="stage">
      <div v-for="(room, i) in rooms" :key="i" class="wall" :class="{ 'wall--last': i === rooms.length - 1 }" :data-i="i" :style="{ '--wall': room.wall, '--floor': room.floor, '--shine': room.shine, '--next': rooms[i + 1]?.wall, '--next-floor': rooms[i + 1]?.floor, color: room.ink, zIndex: rooms.length - i }">
        <p>{{ room.text }}</p>
      </div>
      <div class="open"><slot /></div>
    </div>
  </div>
</template>

<style scoped>
.corridor {
  height: calc(100svh + var(--rooms) * 130svh);
}
.stage {
  position: sticky;
  top: -1px; /* a pixel over the edges: the page may stop between two */
  height: calc(100svh + 2px);
  overflow: hidden;
}
.open {
  position: absolute;
  inset: 0;
}
.wall {
  /* the doorway, --s times as large as when one stands in front of it */
  --s: 0;
  --x1: calc(var(--vx) + (var(--l) - var(--vx)) * var(--s));
  --x2: calc(var(--vx) + (var(--r) - var(--vx)) * var(--s));
  --y1: calc(var(--vy) + (var(--t) - var(--vy)) * var(--s));
  --y2: calc(var(--vy) + (var(--b) - var(--vy)) * var(--s));
  position: absolute;
  inset: 0;
  background: linear-gradient(var(--wall) var(--y2), var(--floor) var(--y2));
  clip-path: polygon(evenodd, 0 0, 100% 0, 100% 100%, 0 100%, 0 0, var(--x1) var(--y1), var(--x2) var(--y1), var(--x2) var(--y2), var(--x1) var(--y2), var(--x1) var(--y1));
}
.wall::before {
  /* light from the next room on the floor */
  content: '';
  position: absolute;
  inset: 0;
  background: var(--shine);
  clip-path: polygon(var(--x1) var(--y2), var(--x2) var(--y2), calc(var(--x2) - 10% * var(--s)) calc(var(--y2) + 40% * var(--s)), calc(var(--x1) - 42% * var(--s)) calc(var(--y2) + 40% * var(--s)));
}
.wall--last {
  /* the sky lies on the last floor: doorway and light are one opening */
  clip-path: polygon(evenodd, 0 0, 100% 0, 100% 100%, 0 100%, 0 0, var(--x1) var(--y1), var(--x2) var(--y1), var(--x2) var(--y2), calc(var(--x2) - 10% * var(--s)) calc(var(--y2) + 40% * var(--s)), calc(var(--x1) - 42% * var(--s)) calc(var(--y2) + 40% * var(--s)), var(--x1) var(--y2), var(--x1) var(--y1));
}
.wall--last::before {
  content: none;
}
.wall p {
  transform: scale(var(--s));
  transform-origin: var(--vx) var(--vy);
}
/* Without motion: the rooms one under another */
@media (prefers-reduced-motion: reduce) {
  .corridor {
    height: auto;
  }
  .stage {
    position: static;
    height: auto;
  }
  .wall,
  .open {
    --s: 1;
    position: relative;
    inset: auto;
    min-height: 100svh;
  }
  .wall + .wall,
  .open {
    z-index: 9 !important; /* above the one before, whose lower edge may lie between two pixels */
    margin-top: -2px;
  }
  .wall {
    clip-path: none;
  }
  .wall::after {
    /* what one sees through the doorway */
    --far: calc(var(--vy) + (var(--b) - var(--vy)) / var(--deep));
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(var(--next, var(--outside)) var(--far), var(--next-floor, var(--outside)) var(--far));
    clip-path: polygon(var(--l) var(--t), var(--r) var(--t), var(--r) var(--b), var(--l) var(--b));
  }
  .wall--last::after {
    clip-path: polygon(var(--l) var(--t), var(--r) var(--t), var(--r) var(--b), calc(var(--r) - 10%) calc(var(--b) + 40%), calc(var(--l) - 42%) calc(var(--b) + 40%), var(--l) var(--b));
  }
}
</style>
