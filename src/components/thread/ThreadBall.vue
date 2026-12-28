<!--
  The wound ball at the end of the red thread (Przykład 7). It is wound turn by turn once it has
  come into view. Each turn is drawn with a margin in the background colour, so it covers what
  lies below. Colours: --thread and --thread-ground (the background the ball lies on).
-->
<script setup>
import { ref } from 'vue';
import { useInView } from '../../composables/useInView';
import { BALL } from './geometry';

const svg = ref(null);
const seen = useInView(svg, '-20%');
</script>

<template>
  <svg ref="svg" class="ball" :class="{ 'is-seen': seen }" viewBox="0 0 400 400" aria-hidden="true">
    <g v-for="(d, i) in BALL.arcs" :key="i" class="turn" :style="{ '--i': i }">
      <path :d="d" class="margin" />
      <path :d="d" class="strand" pathLength="1" />
    </g>
  </svg>
</template>

<style scoped>
.ball {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
  fill: none;
}
.margin {
  stroke: var(--thread-ground);
  stroke-width: 20;
}
.strand {
  stroke: var(--thread);
  stroke-width: 3.1;
  stroke-linecap: round;
  stroke-dasharray: 1 1.01;
}
.turn {
  visibility: hidden;
}
.is-seen .turn {
  visibility: visible;
  transition: visibility 0s linear calc(var(--i) * 28ms + 0.5s);
}
.is-seen .strand {
  animation: wind 0.32s ease-out calc(var(--i) * 28ms + 0.5s) backwards;
}
@keyframes wind {
  from {
    stroke-dashoffset: 1;
  }
}
@media (prefers-reduced-motion: reduce) {
  .turn,
  .is-seen .turn {
    visibility: visible;
    transition: none;
  }
  .is-seen .strand {
    animation: none;
  }
}
</style>
