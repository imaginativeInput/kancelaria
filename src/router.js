import { createRouter, createWebHistory } from 'vue-router';
import { findPost } from './components/blog/posts';
import HomeView from './views/HomeView.vue';

export const examples = [
  { n: '1', name: 'Kolumnada', component: () => import('./views/Przyklad1.vue') },
  { n: '2', name: 'Biblioteka', component: () => import('./views/Przyklad2.vue') },
  { n: '2b', name: 'Biblioteka · żabot', component: () => import('./views/Przyklad2b.vue') },
  { n: '3', name: 'Gabinet', component: () => import('./views/Przyklad3.vue') },
  { n: '4', name: 'Temida', component: () => import('./views/Przyklad4.vue') },
  { n: '5', name: 'Sygnet', component: () => import('./views/Przyklad5.vue') },
  { n: '6', name: 'Toga', component: () => import('./views/Przyklad6.vue'), blog: () => import('./views/Przyklad6Blog.vue') },
  { n: '6b', name: 'Toga · w kolorze', component: () => import('./views/Przyklad6b.vue'), blog: () => import('./views/Przyklad6bBlog.vue') },
  { n: '7', name: 'Nitka', component: () => import('./views/Przyklad7.vue'), blog: () => import('./views/Przyklad7Blog.vue') },
  { n: '8', name: 'Rozmowa', component: () => import('./views/Przyklad8.vue') },
  { n: '9', name: 'Drobny druk', component: () => import('./views/Przyklad9.vue') },
  { n: '10', name: 'Kalendarz', component: () => import('./views/Przyklad10.vue') },
  { n: '11', name: 'Słowo', component: () => import('./views/Przyklad11.vue') },
  { n: '12', name: 'Wyjście', component: () => import('./views/Przyklad12.vue'), blog: () => import('./views/Przyklad12Blog.vue') },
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
  // The blogs: the list of posts, and with a slug one post.
  ...examples
    .filter((ex) => ex.blog)
    .map((ex) => ({
      path: `/przyklad-${ex.n}/blog/:slug?`,
      name: `przyklad-${ex.n}-blog`,
      component: ex.blog,
      // an address of a post that is not there leads to the list
      beforeEnter: (to) => !to.params.slug || findPost(to.params.slug) ? true : `/przyklad-${ex.n}/blog`,
      meta: {
        title: (to) => [findPost(to.params.slug)?.title, 'Blog', `Przykład ${ex.n}`, ex.name, 'Kancelaria Adwokacka Jakub Pyszyński'].filter(Boolean).join(' · '),
      },
    })),
  { path: '/:pathMatch(.*)*', redirect: '/' },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    // Back/forward and a new page jump at once ('instant' overrides the smooth scrolling of
    // global.css); a link to a section of the same page glides there, and one from another page
    // (the blog) lands on it.
    if (savedPosition) return { ...savedPosition, behavior: 'instant' };
    if (to.hash) return { el: to.hash, ...(to.path !== from.path && { behavior: 'instant' }) };
    return { top: 0, behavior: 'instant' };
  },
});

router.afterEach((to) => {
  const { title } = to.meta;
  if (title) document.title = typeof title === 'function' ? title(to) : title;
});

export default router;
