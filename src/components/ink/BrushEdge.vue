<!--
  The painted edge between two sections (ink.js, brushed()). It belongs to the darker one and is
  drawn anew for every width, so that the streaks keep their size.
    --edge-paint   colour of the section below        --edge-ground   colour of the one above
-->
<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { brushed } from './ink';

const props = defineProps({
  height: { type: Number, default: 150 },
  seed: { type: Number, default: 12 },
});
const root = ref(null);
const width = ref(1440);
const shape = computed(() => brushed(width.value, props.height, props.seed));
let observer = null;
onMounted(() => {
  observer = new ResizeObserver(([entry]) => (width.value = Math.round(entry.contentRect.width) || 1440));
  observer.observe(root.value);
});
onBeforeUnmount(() => observer?.disconnect());
</script>

<template>
  <div ref="root" class="edge" aria-hidden="true">
    <svg :viewBox="`0 0 ${width} ${height}`" :width="width" :height="height">
      <path class="paint" :d="shape.field" />
      <path class="gaps" :d="shape.gaps" />
    </svg>
  </div>
</template>

<style scoped>
.edge {
  overflow: hidden;
}
svg {
  display: block;
}
.paint {
  fill: var(--edge-paint);
}
.gaps {
  fill: var(--edge-ground);
}
</style>
