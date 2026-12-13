<!--
  "Wróć": back to the main page with the list of examples. It belongs to this showcase, not to the
  firm's own navigation, so it sits on a row of its own above the header bar.
-->
<script setup>
import { RouterLink } from 'vue-router';
import { BACK } from './content';
import NavIcon from './NavIcon.vue';
</script>

<template>
  <RouterLink class="nav-back" :to="BACK.to" :aria-label="BACK.title" :title="BACK.title"><NavIcon name="back" :size="16" /><span>{{ BACK.label }}</span></RouterLink>
</template>

<style scoped>
.nav-back {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  box-sizing: border-box;
  min-height: 34px;
  padding: 0 14px 0 10px;
  /* a softer version of the text colour, so it works on every theme */
  border: 1px solid color-mix(in srgb, currentColor 38%, transparent);
  border-radius: var(--nav-radius, 0);
  color: inherit;
  font-family: var(--nav-font);
  font-size: 13px;
  font-weight: 500;
  line-height: 1;
  text-decoration: none;
  transition: border-color 0.2s ease;
}
.nav-back:hover {
  border-color: currentColor;
}
.nav-back svg {
  transition: transform 0.2s ease;
}
.nav-back:hover svg {
  transform: translateX(-3px);
}
@media (prefers-reduced-motion: reduce) {
  .nav-back svg {
    transition: none;
  }
}
</style>
