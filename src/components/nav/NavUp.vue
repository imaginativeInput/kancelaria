<!--
  The "up" button: fixed in the bottom-right corner, it scrolls the page one section up, to the
  nearest start of a section above the top of the screen. Pressed in the middle of a section it
  goes to the start of that section; pressed again, to the start of the one before. It shows once
  the page has been scrolled down by half a screen. Both headers render it, so every example has
  one; it takes the colours of the example's menu panel.
-->
<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { UP } from './content';
import { NAV_THEMES, themeProp } from './themes';
import NavIcon from './NavIcon.vue';

const props = defineProps({ theme: themeProp });

const t = computed(() => NAV_THEMES[props.theme]);
const shown = ref(false);

// Where the page's sections start (in page coordinates). Only top-level sections count.
function sectionTops() {
  const y = window.scrollY;
  return [...document.querySelectorAll('#app section')]
    .filter((s) => !s.parentElement.closest('section') && s.getClientRects().length)
    .map((s) => Math.round(s.getBoundingClientRect().top + y));
}

let last = { top: 0, at: -Infinity }; // where the button last scrolled to, and when

function up() {
  // While the page is still gliding to the last target, count from that target, so that a second
  // press goes one more section up instead of to the same place.
  const from = performance.now() - last.at < 1000 ? Math.min(window.scrollY, last.top) : window.scrollY;
  const tops = sectionTops();
  const above = tops.filter((top) => top < from - 4);
  let top = above.length ? Math.max(...above) : 0;
  if (top === tops[0]) top = 0; // the first section: the very top, with the header above it
  last = { top, at: performance.now() };
  window.scrollTo({ top }); // smooth, unless the system asks for reduced motion (global.css)
}

let frame = 0;
function update() {
  frame = 0;
  shown.value = window.scrollY > window.innerHeight * 0.5;
}
function onScroll() {
  if (!frame) frame = requestAnimationFrame(update);
}

onMounted(() => {
  update();
  window.addEventListener('scroll', onScroll, { passive: true });
});
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll);
  cancelAnimationFrame(frame);
});
</script>

<template>
  <Teleport to="body">
    <button class="nav-up" :class="{ 'nav-up--shown': shown }" type="button" :style="t.vars" :inert="!shown" :aria-label="UP.label" :title="UP.label" @click="up"><NavIcon name="up" /></button>
  </Teleport>
</template>

<style scoped>
.nav-up {
  position: fixed;
  right: 20px;
  bottom: calc(20px + env(safe-area-inset-bottom, 0px));
  z-index: 40;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 48px;
  height: 48px;
  margin: 0;
  padding: 0;
  /* the colours of the menu panel, which read well on their own */
  border: 1px solid var(--nav-line);
  border-radius: var(--nav-btn-radius, var(--nav-radius, 0));
  background: var(--nav-menu-bg);
  color: var(--nav-ink);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.14);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  opacity: 0;
  transform: translateY(8px);
  visibility: hidden;
  transition: opacity 0.3s ease, transform 0.3s ease, visibility 0s linear 0.3s;
}
.nav-up.nav-up--shown {
  opacity: 1;
  transform: none;
  visibility: visible;
  transition: opacity 0.3s ease, transform 0.3s ease;
}
.nav-up svg {
  transition: transform 0.2s ease;
}
.nav-up:hover svg {
  transform: translateY(-2px);
}
.nav-up:focus-visible {
  outline: 2px solid var(--nav-focus);
  outline-offset: 3px;
}
@media (min-width: 768px) {
  .nav-up {
    right: 32px;
    bottom: calc(32px + env(safe-area-inset-bottom, 0px));
  }
}
@media (prefers-reduced-motion: reduce) {
  .nav-up,
  .nav-up.nav-up--shown,
  .nav-up svg {
    transform: none;
    transition: none;
  }
}
</style>
