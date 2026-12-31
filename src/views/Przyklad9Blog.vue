<!--
  Przykład 9 · Słowo: the blog, "Swoimi słowami." (/przyklad-9/blog, and /przyklad-9/blog/<slug>
  for one post). "Swoimi słowami" is said of putting a thing in one's own words.

  As in the oath of the main page, print is the law and the pen is his. Every post shows the
  provision that its time limit comes from, word for word, with the term circled; in the margin he
  says what it means. List and post keep the same three columns: small print, the text, the pen.
  The pen marks and the painted edge: components/ink. The posts: components/blog/posts.js.
-->
<script setup>
import { computed, ref } from 'vue';
import { RouterLink, useRoute } from 'vue-router';
import '../assets/h9/fonts/fonts.css';
import PostBody from '../components/blog/PostBody.vue';
import { DISCLAIMER, POSTS, findPost, formatDate } from '../components/blog/posts';
import { BLOG_SITES } from '../components/blog/sites';
import BrushEdge from '../components/ink/BrushEdge.vue';
import LooseLetters from '../components/ink/LooseLetters.vue';
import MarkedLaw from '../components/ink/MarkedLaw.vue';
import { line, stroke } from '../components/ink/ink';
import { SiteNavDesktop, SiteNavMobile } from '../components/nav';
import { CTA, PHONE } from '../components/nav/content';
import { useBodyBackground } from '../composables/useBodyBackground';
import { useInView } from '../composables/useInView';
import { useIsMobile } from '../composables/useIsMobile';

const SITE = BLOG_SITES.p9;
const isMobile = useIsMobile();
useBodyBackground(isMobile, { desktop: '#F6F7F6', mobile: '#F6F7F6' });

const route = useRoute();
const post = computed(() => findPost(route.params.slug));
const others = computed(() => POSTS.filter((other) => other !== post.value));
const address = (of) => `${SITE.blog}/${of.slug}`;
const contact = { path: SITE.home, hash: CTA.href };

const caret = ref(null);
const asked = useInView(caret, '-20%');

// The dash in front of a point of a list, by pen like the marks.
const dash = stroke(line(1, 7, 19, 5, 1), { width: 2.6, seed: 6 });
const DASH = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 12"><path fill="#2b3fd0" d="${dash}"/></svg>`)}")`;
</script>

<template>
  <div class="b11" :style="{ '--dash': DASH }">
    <div class="top">
      <SiteNavMobile v-if="isMobile" theme="p9" :sections="SITE.sections" :blog="SITE.blog" :home="SITE.home" />
      <SiteNavDesktop v-else theme="p9" :sections="SITE.sections" :blog="SITE.blog" :home="SITE.home" />
    </div>

    <main>
      <template v-if="!post">
        <section class="head columns">
          <LooseLetters class="head-title" tag="h1" :text="'Swoimi\nsłowami.'" gather />
          <p class="in-print">Drukiem to, co&nbsp;mówi ustawa.</p>
          <p class="by-pen">Długopisem to, co&nbsp;z&nbsp;niej wynika.</p>
        </section>

        <section class="list" aria-label="Wpisy">
          <article v-for="item in POSTS" :key="item.slug" class="entry columns">
            <p class="meta"><span>{{ item.field }}</span><time :datetime="item.date">{{ formatDate(item.date) }}</time></p>
            <h2 class="entry-title"><RouterLink :to="address(item)">{{ item.title }}</RouterLink></h2>
            <p class="source">{{ item.quote.from }}</p>
            <MarkedLaw class="law" :quote="item.quote.text" :note="item.term.note" :wait="1200" />
          </article>
        </section>
      </template>

      <article v-else :key="post.slug" class="post columns">
        <header class="post-head">
          <p><RouterLink class="all" :to="SITE.blog">Wszystkie wpisy</RouterLink></p>
          <h1 class="post-title">{{ post.title }}</h1>
        </header>
        <p class="meta"><span>{{ post.field }}</span><time :datetime="post.date">{{ formatDate(post.date) }}</time></p>
        <p class="post-lead">{{ post.lead }}</p>

        <p class="source">{{ post.quote.from }}</p>
        <MarkedLaw class="law" :quote="post.quote.text" :note="post.term.note" />

        <p class="basis">Podstawa prawna: {{ post.law }}</p>
        <div class="post-text">
          <PostBody :blocks="post.body" />
          <p class="fine">{{ DISCLAIMER }}</p>
        </div>

        <nav class="more" aria-labelledby="b11-more">
          <h2 id="b11-more">Inne wpisy</h2>
          <ul>
            <li v-for="other in others" :key="other.slug">
              <RouterLink :to="address(other)"><span class="more-title">{{ other.title }}</span> <span class="leader"></span> <span class="more-term">{{ other.term.n }}&nbsp;{{ other.term.unit }}</span></RouterLink>
            </li>
          </ul>
        </nav>
      </article>

      <section class="end" aria-labelledby="b11-end">
        <BrushEdge class="end-edge" />
        <div class="end-in">
          <h2 id="b11-end">Teraz Państwa <span class="last">słowo<span ref="caret" class="caret" :class="{ 'caret--on': asked }" aria-hidden="true"></span></span></h2>
          <div class="act">
            <RouterLink class="btn" :to="contact">{{ CTA.label }}</RouterLink>
            <a class="tel" :href="PHONE.href">{{ PHONE.label }}</a>
          </div>
        </div>
      </section>
    </main>
  </div>
</template>

<style scoped>
.b11 {
  --paper: #f6f7f6;
  --ink: #14163a;
  --pen: #2b3fd0;
  --quiet: #555770; /* ink on paper, for secondary text */
  --m: 72px; /* side margin, the same as in the header */
  --side: clamp(170px, 17vw, 290px); /* column of the small print */
  --notes: clamp(206px, 20vw, 350px); /* column of the pen */
  --gap: clamp(36px, 4vw, 72px);
  --large: 'Literata 72', Literata, Georgia, 'Times New Roman', serif;
  position: relative;
  overflow-x: clip;
  background: var(--paper);
  color: var(--ink);
  font-family: Literata, Georgia, 'Times New Roman', serif;
  font-size: 18px;
  font-variant-numeric: lining-nums;
  line-height: 1.55;
}
.b11 *,
.b11 *::before {
  box-sizing: border-box;
}
/* resets without weight, so that any class below outranks them */
:where(.b11 :is(h1, h2, p, ul)) {
  margin: 0;
  padding: 0;
  font-weight: 400;
  list-style: none;
}
:where(.b11 a) {
  color: inherit;
}
.b11 ::selection {
  background: var(--pen);
  color: #fff;
}
.b11 :focus-visible {
  outline: 3px solid var(--pen);
  outline-offset: 4px;
}
.top {
  position: absolute;
  inset: 0 0 auto;
  z-index: 3;
}
.columns {
  display: grid;
  grid-template-columns: var(--side) minmax(0, 1fr) var(--notes);
  column-gap: var(--gap);
  margin: 0 var(--m);
}
.columns > * {
  grid-column: 2 / -1;
}
.meta,
.source,
.basis {
  grid-column: 1;
  color: var(--quiet);
  font-size: 16px;
  text-wrap: balance;
}
.meta > * {
  display: block;
}

/* ── Head of the list: what is in print, and what is by pen ── */
.head {
  padding: 172px 0 clamp(40px, 4.4vw, 76px);
}
.head-title {
  grid-column: 1 / -1;
  margin-left: -0.05em;
  font: 210 min(calc((100vw - 2 * var(--m)) / 6.7), 262px) / 1 var(--large);
  letter-spacing: -0.05em;
}
.head-title :deep(.line) {
  display: inline-block; /* on phones one below the other */
}
.head-title :deep(.line + .line) {
  margin-left: 0.24em;
}
.in-print,
.by-pen {
  margin-top: clamp(28px, 3vw, 52px);
}
.in-print {
  grid-column: 2;
  font-size: clamp(19px, 1.55vw, 25px);
}
.by-pen {
  grid-column: 3;
  color: var(--pen);
  font-size: clamp(20px, 1.75vw, 28px);
  font-style: italic;
  line-height: 1.3;
  text-wrap: balance;
}

/* ── The list ── */
.entry {
  position: relative; /* the title's link covers the whole entry */
  row-gap: clamp(24px, 2.6vw, 44px);
  padding: clamp(36px, 3.4vw, 58px) 0 clamp(64px, 6.4vw, 108px);
}
.entry::before,
.leader {
  /* the dotted line of a form */
  content: '';
  height: 4px;
  background: radial-gradient(circle, currentColor 1.7px, transparent 2.1px) 0 0 / 10px 4px round;
}
.entry::before {
  position: absolute;
  inset: 0 0 auto;
}
.entry-title {
  font: 230 clamp(36px, 4.4vw, 80px) / 1.06 var(--large);
  letter-spacing: -0.03em;
  text-wrap: balance;
}
.entry-title a {
  text-decoration: underline transparent;
  text-decoration-thickness: 2px;
  text-underline-offset: 0.16em;
  transition: text-decoration-color 0.2s ease;
}
.entry:hover .entry-title a {
  text-decoration-color: var(--pen);
}
.entry-title a::after {
  content: '';
  position: absolute;
  z-index: 1;
  inset: 0;
}
.entry-title a:focus-visible {
  outline: 0;
}
.entry-title a:focus-visible::after {
  outline: 3px solid var(--pen);
  outline-offset: 6px;
}
.law {
  font: 300 clamp(22px, 2vw, 33px) / 1.5 var(--large);
  letter-spacing: -0.008em;
}
.source {
  padding-top: 0.55em; /* on the first line of the provision */
}

/* ── One post ── */
.post {
  row-gap: clamp(36px, 4vw, 68px);
  padding: 156px 0 clamp(56px, 6vw, 96px);
}
.post-head {
  grid-column: 1 / -1;
}
.all {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  font-weight: 500;
  text-decoration-thickness: 1px;
  text-underline-offset: 7px;
}
.post-title {
  max-width: 11.5em;
  margin-top: clamp(28px, 3vw, 52px);
  font: 230 clamp(46px, 7vw, 128px) / 1.02 var(--large);
  letter-spacing: -0.04em;
  text-wrap: balance;
}
.post .meta {
  padding-top: 0.4em;
}
.post-lead {
  max-width: 24em;
  font-size: clamp(21px, 1.75vw, 28px);
  line-height: 1.45;
  text-wrap: pretty;
}
.post .law {
  font-size: clamp(25px, 2.6vw, 44px);
  line-height: 1.44;
}
.post-text {
  grid-column: 2;
}
.post-text :deep(.post-body) {
  max-width: 34em;
  line-height: 1.65;
  text-wrap: pretty;
}
.post-text :deep(.post-body > :first-child) {
  margin-top: 0;
}
.post-text :deep(.post-body h2) {
  margin: 48px 0 0;
  font: 300 34px / 1.15 var(--large);
  letter-spacing: -0.018em;
}
.post-text :deep(.post-body p) {
  margin: 14px 0 0;
}
.post-text :deep(.post-body ul) {
  margin: 16px 0 0;
  padding: 0;
  list-style: none;
}
.post-text :deep(.post-body li) {
  padding-left: 36px;
  background: var(--dash) 0 0.52em / 20px 12px no-repeat;
}
.post-text :deep(.post-body li + li) {
  margin-top: 10px;
}
.fine {
  margin-top: 40px;
  color: var(--quiet);
  font-size: 16px;
  text-wrap: balance;
}
.more h2 {
  font: 300 34px / 1.15 var(--large);
  letter-spacing: -0.018em;
}
.more ul {
  margin-top: 14px;
}
.more a {
  display: flex;
  align-items: baseline;
  gap: 14px;
  padding: 12px 0;
  font-size: 20px;
  text-decoration: none;
}
.leader {
  flex: 1;
  min-width: 24px;
}
.more-term {
  white-space: nowrap;
}
.more a:hover .more-title {
  text-decoration: underline;
  text-decoration-color: var(--pen);
  text-decoration-thickness: 2px;
  text-underline-offset: 6px;
}

/* ── The word goes to the reader ── */
.end {
  --edge-paint: var(--ink);
  --edge-ground: var(--paper);
  color: var(--paper);
}
.end-edge {
  margin-bottom: -1px;
}
.end-in {
  padding: clamp(24px, 3vw, 56px) var(--m) clamp(72px, 7.4vw, 124px);
  background: var(--ink);
}
.end h2 {
  margin-left: -0.03em;
  font: 210 min(calc((100vw - 2 * var(--m)) / 8.2), 200px) / 1 var(--large);
  letter-spacing: -0.045em;
}
.last {
  white-space: nowrap;
}
.caret {
  display: inline-block;
  width: 0.03em;
  min-width: 3px;
  height: 0.86em;
  margin-left: 0.07em;
  background: currentColor;
  vertical-align: -0.12em;
}
.caret--on {
  animation: b11-blink 1.1s steps(1) 4;
}
@keyframes b11-blink {
  50% {
    opacity: 0;
  }
}
.act {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 28px;
  margin-top: clamp(28px, 3.2vw, 56px);
}
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 58px;
  padding: 0 30px;
  background: var(--pen);
  color: #fff;
  font-weight: 500;
  text-decoration: none;
  transition: background-color 0.2s ease, color 0.2s ease;
}
.btn:hover {
  background: var(--paper);
  color: var(--ink);
}
.tel {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  font-size: 19px;
  font-weight: 500;
  text-decoration-thickness: 1px;
  text-underline-offset: 7px;
}
.end :focus-visible {
  outline-color: var(--paper);
}

/* ── Up to 1000 px: the small print stands above the text ── */
@media (max-width: 1000px) {
  .columns {
    grid-template-columns: minmax(0, 1fr) var(--notes);
  }
  .columns > * {
    grid-column: 1 / -1;
  }
  .in-print {
    grid-column: 1;
  }
  .by-pen {
    grid-column: 2;
  }
  .meta {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 24px;
  }
  .entry {
    row-gap: 12px;
  }
  .entry .source {
    margin-top: 16px;
  }
  .post .meta {
    padding-top: 0;
  }
  .post .source {
    margin-bottom: -24px; /* next to the provision, as in the list */
  }
  .more a {
    flex-wrap: wrap;
    row-gap: 0;
  }
  .more-title {
    flex: 1 0 100%;
  }
}

/* ── Phones ── */
@media (max-width: 767.98px) {
  .b11 {
    --m: 20px;
    font-size: 17px;
  }
  .columns {
    grid-template-columns: minmax(0, 1fr);
  }
  .by-pen {
    grid-column: 1;
    margin-top: 6px;
  }
  .head {
    padding-top: 144px;
  }
  .head-title {
    font-size: calc((100vw - 2 * var(--m)) / 3.75);
    line-height: 0.94;
  }
  .head-title :deep(.line) {
    display: block;
  }
  .head-title :deep(.line + .line) {
    margin-left: 0;
  }
  .post {
    padding-top: 140px;
  }
  .end h2 {
    font-size: 15.4vw;
  }
  .end-in {
    padding-bottom: 104px; /* room for the up button */
  }
}
@media (prefers-reduced-motion: reduce) {
  .caret--on {
    animation: none;
  }
  .entry-title a,
  .btn {
    transition: none;
  }
}
</style>
