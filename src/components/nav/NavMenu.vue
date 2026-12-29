<!--
  The menu panel: a modal <dialog>, moved to <body> so the page's CSS and stacking cannot reach it.
  A header opens it with v-model:open (from NavMenuButton). The browser moves focus into the panel
  on open and back to the menu button on close, keeps the page behind it out of reach, and closes
  it on Escape. This component adds: closing on a click outside the panel or on a link, and no
  page scrolling while it is open.
-->
<script setup>
import { computed, onBeforeUnmount, ref, watch } from 'vue';
import { ADDRESS, CTA, EMAIL, PHONE, sectionTarget } from './content';
import { NAV_THEMES, themeProp } from './themes';
import NavBrand from './NavBrand.vue';
import NavIcon from './NavIcon.vue';
import NavLink from './NavLink.vue';

const open = defineModel('open', { type: Boolean, default: false });
const props = defineProps({
  theme: themeProp,
  links: { type: Array, required: true }, // from navLinks()
  home: String, // on the blog only: address of the main page
});

const t = computed(() => NAV_THEMES[props.theme]);
const cta = computed(() => sectionTarget('kontakt', props.home));
const dialog = ref(null);

watch(open, (isOpen) => {
  const el = dialog.value;
  if (!el) return;
  if (isOpen && !el.open) {
    el.showModal();
    lockPageScroll();
  } else if (!isOpen && el.open) {
    close();
  }
});

/* Also the handler of the dialog's own close event (Escape key), so it is safe to run twice.
   A menu link closes the panel here first; the browser then follows the link to its section. */
function close() {
  if (dialog.value?.open) dialog.value.close();
  unlockPageScroll();
  open.value = false;
}

/* A click on the dimmed page outside the panel lands on the <dialog> element itself. */
function onDialogClick(event) {
  if (event.target === dialog.value) close();
}

let savedRootStyle = null;
function lockPageScroll() {
  if (savedRootStyle) return;
  const style = document.documentElement.style;
  savedRootStyle = { overflow: style.overflow, scrollbarGutter: style.scrollbarGutter };
  style.overflow = 'hidden';
  style.scrollbarGutter = 'stable'; // keeps the scrollbar's room, so the page does not jump sideways
}
function unlockPageScroll() {
  if (!savedRootStyle) return;
  Object.assign(document.documentElement.style, savedRootStyle);
  savedRootStyle = null;
}

/* The header unmounts when the page switches between desktop and phone layout, or leaves the route. */
onBeforeUnmount(close);
</script>

<template>
  <Teleport to="body">
    <dialog id="nav-menu" ref="dialog" class="nav-menu" :style="t.vars" aria-label="Menu" @close="close" @click="onDialogClick">
      <div class="nav-menu__inner">
        <div class="nav-menu__top">
          <NavBrand size="mobile" :sub="t.sub" :sub-caps="t.subCaps" :to="home" @click="close" />
          <button class="nav-menu__close" type="button" aria-label="Zamknij menu" autofocus @click="close"><NavIcon name="close" /></button>
        </div>

        <nav aria-label="Menu główne">
          <ul class="nav-menu__links">
            <li v-for="link in links" :key="link.id"><NavLink class="nav-menu__link" :to="link.to" :href="link.href" v-bind="link.attrs" @click="close"><span>{{ link.label }}</span><NavIcon name="arrow" :size="22" /></NavLink></li>
          </ul>
        </nav>

        <div class="nav-menu__contact">
          <p class="nav-menu__eyebrow">Kontakt</p>
          <a class="nav-menu__phone" :href="PHONE.href"><NavIcon name="phone" :size="18" /><span>{{ PHONE.label }}</span></a>
          <a class="nav-menu__detail" :href="EMAIL.href">{{ EMAIL.label }}</a>
          <a class="nav-menu__detail" :href="ADDRESS.href" target="_blank" rel="noopener">{{ ADDRESS.label }}</a>
          <NavLink class="nav-menu__cta" v-bind="cta" @click="close">{{ CTA.label }}</NavLink>
        </div>
      </div>
    </dialog>
  </Teleport>
</template>

<style scoped>
/* Wide screens: a panel on the right over the dimmed page. Phones: the whole screen. */
.nav-menu {
  position: fixed;
  inset: 0 0 0 auto;
  box-sizing: border-box;
  width: min(100%, 440px);
  height: auto;
  max-width: none;
  max-height: none;
  margin: 0;
  padding: 0;
  border: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  background: var(--nav-menu-bg);
  color: var(--nav-ink);
  font-family: var(--nav-font);
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
}
.nav-menu::backdrop {
  background: rgba(10, 10, 10, 0.55);
}
.nav-menu[open] {
  animation: nav-menu-in 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.nav-menu[open]::backdrop {
  animation: nav-menu-fade 0.3s ease;
}
.nav-menu .nav-menu__inner {
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  min-height: 100%;
  padding: 0 32px 36px;
}
.nav-menu .nav-menu__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 22px 0 20px;
  border-bottom: 1px solid var(--nav-menu-rule);
}
.nav-menu .nav-menu__close {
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
  background: transparent;
  color: inherit;
  cursor: pointer;
}
.nav-menu .nav-menu__links {
  margin: 8px 0 0;
  padding: 0;
  list-style: none;
}
.nav-menu .nav-menu__link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  box-sizing: border-box;
  min-height: 72px;
  padding: 12px 0;
  border-bottom: 1px solid var(--nav-menu-rule);
  color: inherit;
  font-family: var(--nav-font-display);
  font-size: 32px;
  font-weight: var(--nav-menu-link-weight);
  line-height: 1.1;
  text-decoration: none;
}
.nav-menu .nav-menu__link[aria-current] span {
  text-decoration: underline;
  text-decoration-thickness: 2px;
  text-underline-offset: 8px;
}
.nav-menu .nav-menu__link svg {
  flex: none;
  opacity: 0.5;
  transition: transform 0.2s ease, opacity 0.2s ease;
}
.nav-menu .nav-menu__link:hover svg {
  opacity: 1;
  transform: translateX(4px);
}
.nav-menu .nav-menu__contact {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  margin-top: auto;
  padding-top: 40px;
}
.nav-menu .nav-menu__eyebrow {
  margin: 0 0 4px;
  color: var(--nav-muted);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}
.nav-menu .nav-menu__phone {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 44px;
  color: inherit;
  font-size: 20px;
  font-weight: 600;
  white-space: nowrap;
  text-decoration: none;
}
.nav-menu .nav-menu__detail {
  color: var(--nav-muted);
  font-size: 15px;
  overflow-wrap: anywhere;
  text-decoration: none;
}
.nav-menu .nav-menu__phone:hover,
.nav-menu .nav-menu__detail:hover {
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 5px;
}
.nav-menu .nav-menu__cta {
  display: flex;
  align-items: center;
  justify-content: center;
  align-self: stretch;
  box-sizing: border-box;
  min-height: 54px;
  margin-top: 18px;
  padding: 0 20px;
  border-radius: var(--nav-radius, 0);
  background: var(--nav-menu-cta-bg);
  color: var(--nav-menu-cta-ink);
  font-size: 16px;
  font-weight: 600;
  text-decoration: none;
  transition: background-color 0.2s ease;
}
.nav-menu .nav-menu__cta:hover {
  background: var(--nav-menu-cta-hover);
}
.nav-menu :focus-visible {
  outline: 2px solid var(--nav-focus);
  outline-offset: 4px;
}

@media (max-width: 767.98px) {
  .nav-menu {
    width: 100%;
  }
  .nav-menu .nav-menu__inner {
    padding: 0 20px 28px;
  }
  .nav-menu .nav-menu__top {
    padding: 16px 0;
  }
  .nav-menu .nav-menu__link {
    min-height: 64px;
    font-size: 30px;
  }
}

@keyframes nav-menu-in {
  from {
    opacity: 0;
    transform: translateX(28px);
  }
}
@keyframes nav-menu-fade {
  from {
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .nav-menu[open],
  .nav-menu[open]::backdrop {
    animation: none;
  }
}
</style>
