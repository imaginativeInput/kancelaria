<!--
  Header of the desktop layout (pages 768 px wide and up): the "Wróć" row (back to the list of
  examples), then brand, menu items, phone, call to action. At 1180 px and below the menu items
  give way to the menu button, which opens NavMenu.

    <SiteNavDesktop theme="p1" :sections="['kancelaria', 'zespol', 'kontakt']" />

  theme     key of NAV_THEMES (themes.js): colours, fonts and layout of one example
  sections  ids of the page's sections the menu links to (content.js); default all
  blog      address of the example's blog, if it has one
  home      on the blog only: address of the main page, where the sections are
-->
<script setup>
import { computed, ref } from 'vue';
import { CTA, PHONE, navLinks, sectionTarget, sectionsProp } from './content';
import { NAV_THEMES, themeProp } from './themes';
import NavBack from './NavBack.vue';
import NavBrand from './NavBrand.vue';
import NavIcon from './NavIcon.vue';
import NavLink from './NavLink.vue';
import NavMenu from './NavMenu.vue';
import NavMenuButton from './NavMenuButton.vue';
import NavUp from './NavUp.vue';

const props = defineProps({ theme: themeProp, sections: sectionsProp, blog: String, home: String });

const t = computed(() => NAV_THEMES[props.theme]);
const links = computed(() => navLinks(props.sections, props));
const cta = computed(() => sectionTarget('kontakt', props.home));
// 'split': menu items left and right of a centred brand; the last item (Kontakt) goes right.
const split = computed(() => t.value.desktop === 'split');
// 'halves': brand and menu items keep to the left half of the page, the rest to the right half.
const halves = computed(() => t.value.desktop === 'halves');
const startLinks = computed(() => (split.value ? links.value.slice(0, -1) : links.value));
const endLinks = computed(() => (split.value ? links.value.slice(-1) : []));
const menuOpen = ref(false);
</script>

<template>
  <header class="nav-d" :class="{ 'nav-d--split': split, 'nav-d--halves': halves }" :style="t.vars">
    <div class="nav-d__top"><NavBack /></div>
    <nav class="nav-d__bar" aria-label="Menu główne">
      <NavBrand v-if="!split" :sub="t.sub" :sub-caps="t.subCaps" :to="home" />
      <ul class="nav-d__links">
        <li v-for="link in startLinks" :key="link.id"><NavLink class="nav-d__link" :to="link.to" :href="link.href" v-bind="link.attrs">{{ link.label }}</NavLink></li>
      </ul>
      <NavBrand v-if="split" :sub="t.sub" :sub-caps="t.subCaps" :to="home" centered />
      <div class="nav-d__actions">
        <ul v-if="endLinks.length" class="nav-d__links">
          <li v-for="link in endLinks" :key="link.id"><NavLink class="nav-d__link" :to="link.to" :href="link.href" v-bind="link.attrs">{{ link.label }}</NavLink></li>
        </ul>
        <a class="nav-d__phone" :href="PHONE.href"><NavIcon name="phone" :size="16" /><span>{{ PHONE.label }}</span></a>
        <NavLink class="nav-d__cta" v-bind="cta">{{ CTA.label }}</NavLink>
        <NavMenuButton class="nav-d__menu-btn" :expanded="menuOpen" @click="menuOpen = true" />
      </div>
    </nav>
    <NavMenu v-model:open="menuOpen" :theme="theme" :links="links" :home="home" />
    <NavUp :theme="theme" />
  </header>
</template>

<style scoped>
/* Selectors start with .nav-d so they outrank the page's base rules (e.g. `.p1-d .k1 a { color: inherit }`). */
.nav-d {
  position: relative;
  z-index: 2;
  padding: 0 72px;
  color: var(--nav-ink);
  font-family: var(--nav-font);
}
.nav-d .nav-d__top {
  display: flex;
  padding-top: 14px;
}
.nav-d .nav-d__bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 14px 0 20px;
  border-bottom: var(--nav-rule);
}
.nav-d .nav-d__links {
  display: flex;
  gap: 2px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.nav-d .nav-d__link,
.nav-d .nav-d__phone {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  min-height: 44px;
  color: inherit;
  font-size: 15px;
  font-weight: 500;
  white-space: nowrap;
  text-decoration: none;
  text-decoration-color: var(--nav-underline, currentColor);
  text-decoration-thickness: 1px;
  text-underline-offset: 7px;
}
.nav-d .nav-d__link {
  padding: 0 13px;
}
.nav-d .nav-d__link:hover,
.nav-d .nav-d__link[aria-current],
.nav-d .nav-d__phone:hover {
  text-decoration-line: underline;
}
.nav-d .nav-d__actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 20px;
}
.nav-d .nav-d__cta {
  display: inline-flex;
  align-items: center;
  box-sizing: border-box;
  min-height: 46px;
  padding: 0 20px;
  border: 1px solid var(--nav-cta-line, var(--nav-line));
  border-radius: var(--nav-radius, 0);
  color: var(--nav-cta-ink, currentColor);
  font-size: 15px;
  font-weight: 500;
  white-space: nowrap;
  text-decoration: none;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
}
.nav-d .nav-d__cta:hover {
  border-color: var(--nav-cta-hover-line, var(--nav-cta-hover-bg));
  background: var(--nav-cta-hover-bg);
  color: var(--nav-cta-hover-ink);
}
.nav-d .nav-d__menu-btn {
  display: none;
}
.nav-d :focus-visible {
  outline: 2px solid var(--nav-focus);
  outline-offset: 4px;
}

.nav-d.nav-d--split .nav-d__bar {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
}
.nav-d.nav-d--halves .nav-d__bar {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) 50%;
  gap: 0;
}
.nav-d.nav-d--halves .nav-d__links {
  justify-self: end;
  padding-right: 22px;
}

/* 'split': each side gets under half the bar, too little for Kontakt + phone + call to action */
@media (min-width: 1180.02px) and (max-width: 1300px) {
  .nav-d.nav-d--split .nav-d__phone {
    display: none;
  }
}
@media (max-width: 1180px) {
  .nav-d .nav-d__links {
    display: none;
  }
  .nav-d .nav-d__menu-btn {
    display: inline-flex;
  }
  .nav-d.nav-d--split .nav-d__bar,
  .nav-d.nav-d--halves .nav-d__bar {
    grid-template-columns: auto minmax(0, 1fr);
  }
}
@media (max-width: 900px) {
  .nav-d .nav-d__phone {
    display: none;
  }
}
@media (max-width: 560px) {
  .nav-d {
    padding: 0 20px;
  }
  .nav-d .nav-d__cta {
    display: none;
  }
}
</style>
