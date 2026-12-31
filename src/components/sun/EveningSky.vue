<!--
  A strip of evening sky. The sun goes down behind its lower edge, the horizon: once, when the strip
  comes into view, and only as far as the time limit says (evening.js). What is written on the sky
  goes in the slot.
  The page sets
    --sun       how wide the sun is
    --west      how far from the left it stands when it is high; it goes down to the right of that
    --fall      how far it goes down, in shares of its width (default 45%)
    --lantern   its colour
-->
<script setup>
import { ref } from 'vue';
import { useInView } from '../../composables/useInView';
import { evening } from './evening';

defineProps({ days: { type: Number, required: true } }); // the time limit

const place = ref(null);
const seen = useInView(place, '-15%');
</script>

<template>
  <div class="sky" :class="{ 'sky--seen': seen }" :style="evening(days)">
    <span ref="place" class="place" aria-hidden="true"><span class="sun"></span></span>
    <slot />
  </div>
</template>

<style scoped>
.sky {
  position: relative;
  overflow: hidden;
  background: var(--sky);
}
.place {
  position: absolute;
  bottom: 0;
  left: calc(var(--west) + (1 - var(--up)) * 12%);
  width: var(--sun);
  height: var(--sun);
}
.sun {
  display: block;
  height: 100%;
  border-radius: 50%;
  background: var(--lantern);
  transform: translateY(calc((1 - var(--up)) * 100% - var(--fall, 45%)));
}
.sky--seen .sun {
  transform: translateY(calc((1 - var(--up)) * 100%));
  transition: transform 1.8s cubic-bezier(0.3, 0.5, 0.2, 1);
}
@media (prefers-reduced-motion: reduce) {
  .sun {
    transform: translateY(calc((1 - var(--up)) * 100%));
  }
  .sky--seen .sun {
    transition: none;
  }
}
</style>
