<!-- Line icons of the navigation: 24×24 grid, drawn in the current text colour. -->
<script setup>
defineProps({
  name: { type: String, required: true }, // menu | close | phone | arrow | back | up
  size: { type: Number, default: 20 },
});

const PATHS = {
  menu: 'M4 9h16M4 15h16',
  close: 'M6 6l12 12M18 6L6 18',
  phone: 'M6.6 3.5h2.6l1.6 4.2-2 1.5a12 12 0 0 0 6 6l1.5-2 4.2 1.6v2.6a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2z',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  back: 'M19 12H5M11 6l-6 6 6 6',
  up: 'M12 19V5M6 11l6-6 6 6',
};
</script>

<template>
  <svg :width="size" :height="size" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path :d="PATHS[name]" /></svg>
</template>
