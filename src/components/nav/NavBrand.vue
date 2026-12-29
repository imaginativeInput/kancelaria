<!--
  The firm's name and subtitle, linking to the top of the page, or from the blog to the main page
  (`to`). Typography comes from the
  theme's --nav-brand-* properties, set by the header or menu panel around it.
-->
<script setup>
import { BRAND } from './content';
import NavLink from './NavLink.vue';

defineProps({
  sub: { type: String, required: true },
  subCaps: Boolean, // subtitle in spaced capitals (Temida: PIASECZNO)
  size: { type: String, default: 'desktop', validator: (size) => ['desktop', 'mobile'].includes(size) },
  centered: Boolean,
  to: String, // on the blog only: address of the main page
});
</script>

<template>
  <NavLink class="nav-brand" :class="[`nav-brand--${size}`, { 'nav-brand--centered': centered }]" :to="to" :href="BRAND.href" :aria-label="BRAND.label">
    <span class="nav-brand__name">{{ BRAND.name }}</span>
    <span class="nav-brand__sub" :class="{ 'nav-brand__sub--caps': subCaps }">{{ sub }}</span>
  </NavLink>
</template>

<style scoped>
/* Selectors start with .nav-brand so they outrank the page's base rules (e.g. `.p1-d .k1 a`). */
.nav-brand {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  color: inherit;
  text-decoration: none;
}
.nav-brand .nav-brand__name {
  font-family: var(--nav-brand-font);
  font-size: var(--nav-brand-size);
  font-weight: var(--nav-brand-weight);
  letter-spacing: var(--nav-brand-track);
  text-transform: var(--nav-brand-case);
  line-height: 1;
  white-space: nowrap;
}
.nav-brand .nav-brand__sub {
  font-size: 13px;
  color: var(--nav-muted);
}
.nav-brand.nav-brand--mobile .nav-brand__name {
  font-size: var(--nav-brand-size-m);
}
.nav-brand.nav-brand--mobile .nav-brand__sub {
  font-size: var(--nav-sub-size-m, 13px);
}
.nav-brand .nav-brand__sub.nav-brand__sub--caps {
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: inherit;
}
.nav-brand.nav-brand--centered {
  align-items: center;
  text-align: center;
}
.nav-brand.nav-brand--centered .nav-brand__sub--caps {
  padding-left: 0.3em; /* balances the letter-spacing after the last letter, so the word sits centred */
}
</style>
