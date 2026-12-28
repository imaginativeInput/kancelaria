<!--
  A door that stands ajar and opens when it is pointed at, tapped or reached with the keyboard.
  On its leaf: the trouble. Behind it: the way out (Przykład 12).
-->
<script setup>
import { ref, useId } from 'vue';

defineProps({
  name: { type: String, required: true },
  exit: { type: String, required: true },
  text: { type: String, required: true },
  shut: Boolean, // until the door has come into view
});

const open = defineModel('open', { type: Boolean, default: false });
const id = useId();
const over = ref(false);

// A mouse opens the door by pointing; touch and keyboard go through the button.
function point(event, value) {
  if (event.pointerType === 'mouse') over.value = value;
}
</script>

<template>
  <div class="door" :class="{ 'door--open': open || over, 'door--shut': shut }" @pointerenter="point($event, true)" @pointerleave="point($event, false)">
    <div :id="id" class="behind">
      <p class="exit">{{ exit }}</p>
      <p>{{ text }}</p>
    </div>
    <h3 class="leaf">
      <button type="button" :aria-expanded="open" :aria-controls="id" @click="open = !open"><span>{{ name }}</span></button>
    </h3>
  </div>
</template>

<style scoped>
.door {
  position: relative;
  perspective: 1500px;
}
.behind {
  height: 100%;
  padding: clamp(16px, 1.7vw, 28px);
  background: var(--light);
  color: var(--room);
  font-size: clamp(16px, 1.35vw, 22px);
  line-height: 1.4;
}
.behind p {
  visibility: hidden;
  opacity: 0;
  transition: opacity 0.2s ease, visibility 0s 0.2s;
}
.door--open .behind p {
  visibility: visible;
  opacity: 1;
  transition: opacity 0.4s ease 0.15s;
}
.exit {
  margin-bottom: 14px;
  font: 400 clamp(min(25px, 6.5vw), 2.8vw, 48px) / 1.02 'Bagnard PL', Georgia, serif;
  letter-spacing: -0.01em;
}
.leaf {
  position: absolute;
  inset: 0;
  margin: 0;
  font-weight: 400;
  transform: rotateY(-21deg);
  transform-origin: 0 50%;
  transition: transform 0.75s cubic-bezier(0.3, 0.75, 0.25, 1);
}
.door--shut .leaf {
  transform: none;
}
.door--open .leaf {
  transform: rotateY(-101deg);
}
.leaf button {
  position: relative;
  display: block;
  width: 100%;
  height: 100%;
  padding: clamp(16px, 1.7vw, 28px);
  border: 0;
  border-radius: 0;
  background: var(--door);
  color: var(--room);
  font: 400 clamp(min(22px, 8.4vw - 10.6px), 2.35vw, 40px) / 1.04 'Bagnard PL', Georgia, serif;
  letter-spacing: -0.01em;
  text-align: left;
  cursor: pointer;
  transition: background-color 0.75s ease;
}
.door--open .leaf button {
  background: var(--door-back); /* now one sees its other side, in the shade */
}
.leaf button::after {
  /* the knob */
  content: '';
  position: absolute;
  top: 55%;
  right: 9%;
  width: clamp(14px, 1.3vw, 20px);
  aspect-ratio: 1;
  border-radius: 50%;
  background: var(--room);
}
.leaf span {
  position: absolute;
  inset: clamp(16px, 1.7vw, 28px) 8% auto clamp(16px, 1.7vw, 28px);
  transition: opacity 0.25s ease 0.2s;
}
.door--open .leaf span {
  opacity: 0;
}
.leaf button:focus-visible {
  outline: 3px solid var(--room);
  outline-offset: 4px;
}
.door--open:has(:focus-visible) .behind {
  outline: 3px solid var(--room);
  outline-offset: 4px;
}
@media (prefers-reduced-motion: reduce) {
  .leaf,
  .leaf button,
  .leaf span,
  .door--open .leaf span,
  .behind p,
  .door--open .behind p {
    transition: none;
  }
}
</style>
