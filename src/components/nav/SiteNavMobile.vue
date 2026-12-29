<!--
  Header of the phone layout (pages narrower than 768 px): the "Wróć" row (back to the list of
  examples), then brand and the menu button, which opens NavMenu with the menu items, phone,
  e-mail and address.

    <SiteNavMobile theme="p1" :sections="['kancelaria', 'zespol', 'kontakt']" />

  theme     key of NAV_THEMES (themes.js): colours, fonts and layout of one example
  sections  ids of the page's sections the menu links to (content.js); default all
  blog      address of the example's blog, if it has one
  home      on the blog only: address of the main page, where the sections are
-->
<script setup>
import { computed, ref } from 'vue';
import { PHONE, navLinks, sectionsProp } from './content';
import { NAV_THEMES, themeProp } from './themes';
import NavBack from './NavBack.vue';
import NavBrand from './NavBrand.vue';
import NavIcon from './NavIcon.vue';
import NavMenu from './NavMenu.vue';
import NavMenuButton from './NavMenuButton.vue';
import NavUp from './NavUp.vue';

const props = defineProps({ theme: themeProp, sections: sectionsProp, blog: String, home: String });

const t = computed(() => NAV_THEMES[props.theme]);
const links = computed(() => navLinks(props.sections, props));
// 'centered': phone button left, brand in the middle, menu button right.
const centered = computed(() => t.value.mobile === 'centered');
const menuOpen = ref(false);
</script>

<template>
  <header class="nav-m" :style="t.vars">
    <div class="nav-m__top"><NavBack /></div>
    <div class="nav-m__bar" :class="{ 'nav-m__bar--centered': centered }">
      <a v-if="centered" class="nav-m__phone" :href="PHONE.href" :aria-label="`Zadzwoń: ${PHONE.label}`"><NavIcon name="phone" :size="18" /></a>
      <NavBrand size="mobile" :sub="t.sub" :sub-caps="t.subCaps" :to="home" :centered="centered" />
      <NavMenuButton :expanded="menuOpen" @click="menuOpen = true" />
    </div>
    <NavMenu v-model:open="menuOpen" :theme="theme" :links="links" :home="home" />
    <NavUp :theme="theme" />
  </header>
</template>

<style scoped>
/* Selectors start with .nav-m so they outrank the page's base rules (e.g. `.p1-m .k1 a { color: inherit }`). */
.nav-m {
  position: relative;
  z-index: 2;
  margin: 0 20px;
  border-bottom: var(--nav-rule);
  color: var(--nav-ink);
  font-family: var(--nav-font);
}
.nav-m .nav-m__top {
  display: flex;
  padding-top: 12px;
}
.nav-m .nav-m__bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 0 16px;
}
.nav-m .nav-m__bar.nav-m__bar--centered {
  display: grid;
  grid-template-columns: 48px minmax(0, 1fr) 48px;
  gap: 8px;
  padding: 10px 0 14px;
}
.nav-m .nav-m__phone {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 48px;
  height: 48px;
  border: 1px solid var(--nav-phone-line, var(--nav-line));
  color: inherit;
}
.nav-m :focus-visible {
  outline: 2px solid var(--nav-focus);
  outline-offset: 4px;
}
</style>
