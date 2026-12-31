<!--
  A sentence whose letters come loose. `away` says how far each has flown: 0 in its place, 1 gone.
  The page sets it with --away on the element (scroll), or uses `gather`: then the letters come
  together when the page opens. Screen readers get the sentence in one piece.
-->
<script setup>
import { random } from './ink';

const props = defineProps({
  text: { type: String, required: true }, // lines divided by \n
  gather: Boolean,
  tag: { type: String, default: 'p' },
  seed: { type: Number, default: 5 },
});

const next = random(props.seed);
const lines = props.text.split('\n').map((words) =>
  [...words].map((letter) => ({
    letter: letter === ' ' ? '\u00a0' : letter,
    // where it goes, in shares of the letter size, how it turns, and when it lets go
    style: {
      '--x': (next() * 5.2 - 2.1).toFixed(2),
      '--y': (-1.6 - next() * 3.4).toFixed(2),
      '--turn': `${Math.round(next() * 220 - 110)}deg`,
      '--late': next().toFixed(2),
    },
  })),
);
</script>

<template>
  <component :is="tag" class="loose" :class="{ 'loose--gather': gather }">
    <span class="whole">{{ text.replace('\n', ' ') }}</span>
    <span v-for="(letters, i) in lines" :key="i" class="line" aria-hidden="true"><span v-for="({ letter, style }, j) in letters" :key="j" class="letter" :style="style">{{ letter }}</span></span>
  </component>
</template>

<style scoped>
.whole {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.line {
  display: block;
  white-space: nowrap;
}
.letter {
  /* a letter leaves between --late * 0.55 and the end */
  --t: clamp(0, (var(--away, 0) - var(--late) * 0.55) / 0.45, 1);
  display: inline-block;
  opacity: calc(1 - var(--t) * var(--t));
  transform: translate(calc(var(--x) * var(--t) * var(--t) * 1em), calc(var(--y) * var(--t) * var(--t) * 1em)) rotate(calc(var(--turn) * var(--t)));
}
.loose--gather .letter {
  animation: gather 1.5s cubic-bezier(0.2, 0.75, 0.25, 1) calc(var(--late) * 0.35s) both;
}
@keyframes gather {
  from {
    opacity: 0;
    transform: translate(calc(var(--x) * 0.9em), calc((var(--y) + 3.2) * 0.7em)) rotate(var(--turn));
  }
  45% {
    opacity: 0.35;
  }
}
@media (prefers-reduced-motion: reduce) {
  .letter {
    --t: 0;
  }
  .loose--gather .letter {
    animation: none;
  }
}
</style>
