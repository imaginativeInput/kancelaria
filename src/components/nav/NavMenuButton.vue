<!-- The button that opens the menu panel (NavMenu). The header around it decides when it shows. -->
<script setup>
import NavIcon from './NavIcon.vue';

defineProps({
  expanded: Boolean, // whether the menu panel is open
});
</script>

<template>
  <button class="nav-menu-btn" type="button" aria-label="Otwórz menu" aria-haspopup="dialog" aria-controls="nav-menu" :aria-expanded="expanded ? 'true' : 'false'">
    <NavIcon name="menu" />
  </button>
</template>

<style scoped>
.nav-menu-btn {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 48px;
  height: 48px;
  padding: 0;
  border: 1px solid var(--nav-line);
  border-radius: var(--nav-btn-radius, 0);
  background: var(--nav-btn-bg, transparent);
  color: inherit;
  cursor: pointer;
}
</style>
