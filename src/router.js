import { createRouter, createWebHistory } from 'vue-router';
import HomeView from './views/HomeView.vue';

export const examples = [
  { n: '1', name: 'Kolumnada', component: () => import('./views/Przyklad1.vue') },
  { n: '2', name: 'Biblioteka', component: () => import('./views/Przyklad2.vue') },
  { n: '2b', name: 'Biblioteka · żabot', component: () => import('./views/Przyklad2b.vue') },
  { n: '3', name: 'Gabinet', component: () => import('./views/Przyklad3.vue') },
  { n: '4', name: 'Temida', component: () => import('./views/Przyklad4.vue') },
  { n: '5', name: 'Sygnet', component: () => import('./views/Przyklad5.vue') },
  { n: '6', name: 'Toga', component: () => import('./views/Przyklad6.vue') },
  { n: '7', name: 'Nitka', component: () => import('./views/Przyklad7.vue') },
  { n: '8', name: 'Rozmowa', component: () => import('./views/Przyklad8.vue') },
  { n: '9', name: 'Drobny druk', component: () => import('./views/Przyklad9.vue') },
  { n: '10', name: 'Kalendarz', component: () => import('./views/Przyklad10.vue') },
  { n: '11', name: 'Słowo', component: () => import('./views/Przyklad11.vue') },
  { n: '12', name: 'Wyjście', component: () => import('./views/Przyklad12.vue') },
  { n: '13', name: 'Fortuna', component: () => import('./views/Przyklad13.vue') },
];

const routes = [
  { path: '/', name: 'home', component: HomeView, meta: { title: 'Przykłady · Kancelaria Adwokacka Jakub Pyszyński' } },
  ...examples.map((ex) => ({
    path: `/przyklad-${ex.n}`,
    name: `przyklad-${ex.n}`,
    component: ex.component,
    meta: { title: `Przykład ${ex.n} · ${ex.name} · Kancelaria Adwokacka Jakub Pyszyński` },
  })),
  { path: '/:pathMatch(.*)*', redirect: '/' },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    // Back/forward and a new page jump at once ('instant' overrides the smooth scrolling of
    // global.css); a link to a section of the same page glides there.
    if (savedPosition) return { ...savedPosition, behavior: 'instant' };
    if (to.hash && to.path === from.path) return { el: to.hash };
    return { top: 0, behavior: 'instant' };
  },
});

router.afterEach((to) => {
  if (to.meta.title) document.title = to.meta.title;
});

export default router;
