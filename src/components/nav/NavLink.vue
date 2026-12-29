<!--
  A link of the navigation: a route of the app when it has `to`, a plain anchor when it has only
  `href` (a section of the page one is on). Class and listeners go to the <a> either way.
-->
<script setup>
import { RouterLink } from 'vue-router';

defineProps({
  to: { type: [String, Object], default: undefined },
  href: { type: String, default: undefined },
});
</script>

<template>
  <RouterLink v-if="to" :to="to"><slot /></RouterLink>
  <a v-else :href="href"><slot /></a>
</template>
