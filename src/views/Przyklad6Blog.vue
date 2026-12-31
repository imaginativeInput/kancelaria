<!--
  Przykład 6 · Toga: the blog, "Z drugiej strony" (/przyklad-6/blog, and /przyklad-6/blog/<slug>
  for one post).

  The two halves of the main page go on down the blog. In the list every post lies across them:
  the case on the white half, the time one has on the black one. In a post the text is read on
  white, and the black half keeps the time limit in sight. Green marks what can be pressed.
  The posts: components/blog/posts.js. Przykład 6b has the same blog (Przyklad6bBlog.vue).
-->
<script setup>
import '../assets/h6/fonts/fonts.css';
import { computed } from 'vue';
import { RouterLink, useRoute } from 'vue-router';
import PostBody from '../components/blog/PostBody.vue';
import { DISCLAIMER, POSTS, findPost, formatDate } from '../components/blog/posts';
import { BLOG_SITES } from '../components/blog/sites';
import { SiteNavDesktop, SiteNavMobile } from '../components/nav';
import { CTA, PHONE } from '../components/nav/content';
import { useBodyBackground } from '../composables/useBodyBackground';
import { useIsMobile } from '../composables/useIsMobile';

const { site } = defineProps({ site: { type: String, default: 'p6' } }); // key of BLOG_SITES
const SITE = BLOG_SITES[site];
const isMobile = useIsMobile();
useBodyBackground(isMobile, { desktop: '#FFFFFF', mobile: '#FFFFFF' });

const route = useRoute();
const post = computed(() => findPost(route.params.slug));
const others = computed(() => POSTS.filter((other) => other !== post.value));
const address = (of) => `${SITE.blog}/${of.slug}`;
const contact = { path: SITE.home, hash: CTA.href };
</script>

<template>
  <div class="b6">
    <div class="top">
      <SiteNavMobile v-if="isMobile" theme="p6" :sections="SITE.sections" :blog="SITE.blog" :home="SITE.home" />
      <SiteNavDesktop v-else theme="p6" :sections="SITE.sections" :blog="SITE.blog" :home="SITE.home" />
    </div>

    <main>
      <template v-if="!post">
        <section class="head">
          <h1 class="head-title wide">Z&nbsp;drugiej <br />strony.</h1>
          <p class="head-lead">W każdym wpisie jedna sprawa: co się stało i&nbsp;ile jest czasu.</p>
        </section>

        <section class="list" aria-label="Wpisy">
          <article v-for="item in POSTS" :key="item.slug" class="row">
            <div class="row-case">
              <p class="meta"><span>{{ item.field }}</span><time :datetime="item.date">{{ formatDate(item.date) }}</time></p>
              <h2 class="row-title wide"><RouterLink :to="address(item)">{{ item.title }}</RouterLink></h2>
              <p class="row-lead">{{ item.lead }}</p>
            </div>
            <div class="row-term">
              <p class="term"><span class="term-n wide">{{ item.term.n }}</span> <span class="term-unit wide">{{ item.term.unit }}</span></p>
              <p class="term-note">{{ item.term.note }}</p>
            </div>
          </article>
        </section>
      </template>

      <article v-else :key="post.slug" class="post">
        <header class="post-head">
          <p><RouterLink class="all" :to="SITE.blog">Wszystkie wpisy</RouterLink></p>
          <p class="meta"><span>{{ post.field }}</span><time :datetime="post.date">{{ formatDate(post.date) }}</time></p>
          <h1 class="post-title wide">{{ post.title }}</h1>
          <p class="post-lead">{{ post.lead }}</p>
        </header>

        <aside class="post-side">
          <div class="post-stick">
            <p class="term"><span class="term-n wide">{{ post.term.n }}</span> <span class="term-unit wide">{{ post.term.unit }}</span></p>
            <p class="term-note">{{ post.term.note }}</p>
            <p class="law">Podstawa prawna: {{ post.law }}</p>
            <div class="act">
              <RouterLink class="btn" :to="contact">{{ CTA.label }}</RouterLink>
              <a class="tel" :href="PHONE.href">{{ PHONE.label }}</a>
            </div>
          </div>
        </aside>

        <div class="post-text">
          <PostBody :blocks="post.body" />
          <p class="fine">{{ DISCLAIMER }}</p>
          <nav class="more" aria-labelledby="b6-more">
            <h2 id="b6-more" class="wide">Inne wpisy</h2>
            <ul>
              <li v-for="other in others" :key="other.slug"><RouterLink :to="address(other)">{{ other.title }}</RouterLink></li>
            </ul>
          </nav>
        </div>
      </article>

      <section class="urgent" aria-labelledby="b6-urgent">
        <h2 id="b6-urgent" class="urgent-title">Termin już biegnie?</h2>
        <a class="urgent-tel wide" :href="PHONE.href"><span>Proszę dzwonić.</span> <span>{{ PHONE.label }}</span></a>
      </section>
    </main>
  </div>
</template>

<style scoped>
.b6 {
  --white: #fff;
  --black: #000;
  --green: #1e7460;
  --green-dark: #185f4f;
  --grey: #595959; /* black at 65 %, for second-rank text on white */
  --grey-on-black: #b3b3b3;
  --m: 72px; /* side margin, the same as in the header */
  position: relative;
  isolation: isolate;
  overflow-x: clip;
  background: var(--white);
  color: var(--black);
  font-family: 'Mona Sans', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Arial, sans-serif;
  font-size: 18px;
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
}
.b6 *,
.b6 *::before {
  box-sizing: border-box;
}
/* resets without weight, so that any class below outranks them */
:where(.b6 :is(h1, h2, p, ul)) {
  margin: 0;
  padding: 0;
  list-style: none;
}
:where(.b6 a) {
  color: inherit;
}
.b6 :focus-visible {
  outline: 3px solid var(--green);
  outline-offset: 4px;
}
.wide {
  font-weight: 600;
  font-stretch: 116%;
  letter-spacing: -0.035em;
}
/* The header lies across both halves. It is white; `difference` turns it black on white. */
.top {
  position: absolute;
  inset: 0 0 auto;
  z-index: 3;
  mix-blend-mode: difference;
}

/* ── Head of the list ── */
.head {
  display: grid;
  grid-template-columns: 1fr 1fr;
}
.head-title {
  padding: 168px 40px 64px var(--m);
  font-size: clamp(48px, 7.4vw, 124px);
  line-height: 0.98;
}
.head-lead {
  display: flex;
  align-items: flex-end;
  padding: 168px var(--m) 72px 48px;
  background: var(--black);
  color: var(--white);
  font-size: clamp(20px, 1.9vw, 28px);
  line-height: 1.4;
  text-wrap: balance;
}

/* ── The list: each post across both halves ── */
.row {
  position: relative; /* the title's link covers the whole row */
  display: grid;
  grid-template-columns: 1fr 1fr;
}
.row-case {
  padding: clamp(48px, 5vw, 80px) 48px clamp(48px, 5vw, 80px) var(--m);
  border-top: 1px solid #d4d4d4;
}
.row-term {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: clamp(48px, 5vw, 80px) var(--m) clamp(48px, 5vw, 80px) 48px;
  border-top: 1px solid #333;
  background: var(--black);
  color: var(--white);
  transition: background-color 0.3s ease;
}
.row:hover .row-term,
.row:has(a:focus-visible) .row-term {
  background: var(--green);
}
.meta {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 24px;
  color: var(--grey);
  font-size: 16px;
}
.row-title {
  max-width: 14em;
  margin-top: 16px;
  font-size: clamp(28px, 2.9vw, 48px);
  line-height: 1.12;
  text-wrap: balance;
}
.row-title a {
  text-decoration: underline;
  text-decoration-color: var(--green);
  text-decoration-thickness: 0.06em;
  text-underline-offset: 0.17em;
}
.row:hover .row-title a {
  text-decoration-thickness: 0.12em;
}
.row-title a::after {
  content: '';
  position: absolute;
  inset: 0;
}
.row-title a:focus-visible {
  outline: 0;
}
.row-title a:focus-visible::after {
  outline: 3px solid var(--green);
  outline-offset: -8px;
}
.row-lead {
  max-width: 30em;
  margin-top: 20px;
  text-wrap: pretty;
}
.term {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  column-gap: 0.18em;
  font-size: clamp(34px, 3.8vw, 64px);
  line-height: 1;
}
.term-n {
  font-size: 2.8em;
  line-height: 0.85;
}
.term-note {
  max-width: 20em;
  margin-top: 16px;
  font-size: clamp(17px, 1.4vw, 21px);
  line-height: 1.4;
}

/* ── One post: text on white, the time limit on black ── */
.post {
  display: grid;
  grid-template: 'head side' auto 'text side' 1fr / minmax(0, 1fr) minmax(0, 1fr);
}
.post-head {
  grid-area: head;
  padding: 148px 56px 0 var(--m);
}
.all {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  font-weight: 600;
  text-decoration-color: var(--green);
  text-decoration-thickness: 2px;
  text-underline-offset: 7px;
}
.post-head .meta {
  margin-top: 40px;
}
.post-title {
  max-width: 13em;
  margin-top: 16px;
  font-size: clamp(36px, 3.7vw, 64px);
  line-height: 1.06;
  text-wrap: balance;
}
.post-lead {
  max-width: 26em;
  margin-top: 28px;
  font-size: clamp(20px, 1.7vw, 25px);
  line-height: 1.45;
  text-wrap: pretty;
}
.post-text {
  grid-area: text;
  padding: 16px 56px 104px var(--m);
}
.post-text :deep(.post-body) {
  max-width: 34em;
  line-height: 1.65;
}
.post-text :deep(.post-body h2) {
  margin: 44px 0 0;
  font-size: 26px;
  font-weight: 600;
  font-stretch: 116%;
  letter-spacing: -0.02em;
  line-height: 1.2;
}
.post-text :deep(.post-body p) {
  margin: 16px 0 0;
}
.post-text :deep(.post-body ul) {
  margin: 16px 0 0;
  padding: 0;
  list-style: none;
}
.post-text :deep(.post-body li) {
  position: relative;
  padding-left: 30px;
}
.post-text :deep(.post-body li + li) {
  margin-top: 10px;
}
.post-text :deep(.post-body li)::before {
  /* a fold of the żabot */
  content: '';
  position: absolute;
  top: 0.45em;
  left: 2px;
  width: 6px;
  height: 0.9em;
  background: var(--green);
}
.fine {
  max-width: 34em;
  margin-top: 40px;
  color: var(--grey);
  font-size: 15px;
}
.more {
  max-width: 34em;
  margin-top: 56px;
  border-top: 2px solid var(--black);
}
.more h2 {
  margin-top: 24px;
  font-size: 22px;
}
.more li {
  margin-top: 8px;
}
.more a {
  display: inline-block;
  padding-block: 6px;
  text-decoration-color: var(--green);
  text-decoration-thickness: 1px;
  text-underline-offset: 6px;
}
.more a:hover {
  text-decoration-thickness: 3px;
}
.post-side {
  grid-area: side;
  padding: 148px var(--m) 72px 56px;
  background: var(--black);
  color: var(--white);
}
.post-stick {
  position: sticky;
  top: 48px;
}
.post-side .term {
  font-size: clamp(38px, 4.6vw, 80px);
}
.law {
  max-width: 24em;
  margin-top: 40px;
  color: var(--grey-on-black);
  font-size: 16px;
}
.act {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px 32px;
  margin-top: 40px;
}
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 60px;
  padding: 0 32px;
  background: var(--green);
  color: var(--white);
  font-weight: 600;
  text-decoration: none;
  transition: background-color 0.2s ease;
}
.btn:hover {
  background: var(--green-dark);
}
.tel {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  font-size: 20px;
  font-weight: 600;
  text-decoration-thickness: 1px;
  text-underline-offset: 7px;
}
.post-side :focus-visible {
  outline-color: var(--white);
}

/* ── Urgent ── */
.urgent {
  padding: clamp(68px, 6.2vw, 104px) var(--m);
  background: var(--green);
  color: var(--white);
}
.urgent-title {
  font-size: clamp(20px, 1.9vw, 28px);
  font-weight: 500;
  line-height: 1.35;
}
.urgent-tel {
  display: inline-block;
  margin-top: 18px;
  font-size: clamp(38px, 6.6vw, 118px);
  line-height: 1.04;
  text-decoration: none;
}
.urgent-tel span {
  display: block;
  white-space: nowrap;
}
.urgent-tel:hover span:last-child {
  text-decoration: underline;
  text-decoration-thickness: 0.05em;
  text-underline-offset: 0.12em;
}
.urgent :focus-visible {
  outline-color: var(--white);
}

/* ── Up to 1000 px: the halves lie one above the other, white then black ── */
@media (max-width: 1000px) {
  .head,
  .row {
    grid-template-columns: minmax(0, 1fr);
  }
  .head-title {
    padding: 148px var(--m) 40px;
  }
  .head-lead {
    padding: 28px var(--m) 32px;
  }
  .row-case {
    padding: 40px var(--m);
  }
  .row-term {
    padding: 28px var(--m) 32px;
    border-top: 0;
  }
  .post {
    grid-template: none / minmax(0, 1fr);
  }
  .post-head,
  .post-side,
  .post-text {
    grid-area: auto;
  }
  .post-head {
    padding: 136px var(--m) 40px;
  }
  .post-side {
    padding: 36px var(--m) 40px;
  }
  .post-stick {
    position: static;
  }
  .post-text {
    padding: 8px var(--m) 72px;
  }
}

/* ── Phones ── */
@media (max-width: 767.98px) {
  .b6 {
    --m: 20px;
    font-size: 17px;
  }
  .head-title {
    padding-top: 124px;
    font-size: min(13vw, 72px);
  }
  .post-head {
    padding-top: 116px;
  }
  .urgent {
    padding-bottom: 104px; /* room for the up button */
  }
  .urgent-tel {
    font-size: min(10.6vw, 64px); /* the number fills the line */
  }
}

@media (prefers-reduced-motion: reduce) {
  .row-term,
  .btn {
    transition: none;
  }
}
</style>
