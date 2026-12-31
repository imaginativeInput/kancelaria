<!--
  Przykład 8 · Rozmowa: the blog, "Odpowiadam." (/przyklad-8/blog, and /przyklad-8/blog/<slug> for
  one post). On the main page he listens, here he answers.

  Every post is an exchange in dialogue dashes: the question of a client, and an answer that begins
  with the time one has. The disc of the main page is the sun behind it: the less time, the lower it
  stands and the darker the sky (components/sun). Below the horizon, on light ground, is the post: in
  the list its title, on its own page the whole text. The posts: components/blog/posts.js.
-->
<script setup>
import '../assets/h8/fonts/fonts.css';
import { computed } from 'vue';
import { RouterLink, useRoute } from 'vue-router';
import PostBody from '../components/blog/PostBody.vue';
import { DISCLAIMER, POSTS, findPost, formatDate } from '../components/blog/posts';
import { BLOG_SITES } from '../components/blog/sites';
import { SiteNavDesktop, SiteNavMobile } from '../components/nav';
import { CTA, PHONE } from '../components/nav/content';
import EveningSky from '../components/sun/EveningSky.vue';
import { evening } from '../components/sun/evening';
import { useBodyBackground } from '../composables/useBodyBackground';
import { useIsMobile } from '../composables/useIsMobile';

const SITE = BLOG_SITES.p8;
const isMobile = useIsMobile();
useBodyBackground(isMobile, { desktop: '#35505E', mobile: '#35505E' });

const route = useRoute();
const post = computed(() => findPost(route.params.slug));
// the posts shown as strips of sky: all of them, or below a post the other ones
const shown = computed(() => POSTS.filter((item) => item !== post.value));
const address = (of) => `${SITE.blog}/${of.slug}`;
const contact = { path: SITE.home, hash: CTA.href };
/** A question sentence by sentence: if it needs two lines, the second begins with the second sentence. */
const sentences = (ask) => ask.split(/(?<=\.) /);
</script>

<template>
  <div class="b8">
    <div class="top">
      <SiteNavMobile v-if="isMobile" theme="p8" :sections="SITE.sections" :blog="SITE.blog" :home="SITE.home" />
      <SiteNavDesktop v-else theme="p8" :sections="SITE.sections" :blog="SITE.blog" :home="SITE.home" />
    </div>

    <main>
      <!-- the sky of the first post begins up here -->
      <section v-if="!post" class="head" :style="evening(POSTS[0].term.days)">
        <h1 class="say">Odpowiadam.</h1>
        <p class="head-lead">Na jedno pytanie naraz. Im&nbsp;niżej słońce, tym mniej czasu.</p>
      </section>

      <article v-else :key="post.slug">
        <EveningSky class="post-sky" :days="post.term.days">
          <p><RouterLink class="all" :to="SITE.blog">Wszystkie pytania</RouterLink></p>
          <p class="ask"><template v-for="part in sentences(post.ask)" :key="part"><span>{{ part }}</span>{{ ' ' }}</template></p>
          <p class="answer"><span class="term">{{ post.term.n }} {{ post.term.unit }}</span> <span class="note">{{ post.term.note }}.</span></p>
        </EveningSky>

        <div class="post-ground">
          <header class="post-head">
            <h1 class="post-title">{{ post.title }}</h1>
            <p class="meta"><span>{{ post.field }}</span><time :datetime="post.date">{{ formatDate(post.date) }}</time></p>
            <p class="law">Podstawa prawna: {{ post.law }}</p>
          </header>
          <div class="post-text">
            <p class="post-lead">{{ post.lead }}</p>
            <PostBody :blocks="post.body" />
            <div class="same">
              <p class="ask">Czy u&nbsp;mnie będzie tak samo?</p>
              <p class="answer">{{ DISCLAIMER }}</p>
              <div class="act">
                <RouterLink class="btn" :to="contact">{{ CTA.label }}</RouterLink>
                <a class="tel" :href="PHONE.href">{{ PHONE.label }}</a>
              </div>
            </div>
          </div>
        </div>
      </article>

      <section class="list" :class="{ 'list--more': post }" :aria-label="post ? 'Inne pytania' : 'Wpisy'">
        <h2 v-if="post" class="more">Inne pytania</h2>
        <article v-for="item in shown" :key="item.slug" class="entry">
          <div class="ground">
            <component :is="post ? 'h3' : 'h2'" class="title"><RouterLink :to="address(item)">{{ item.title }}</RouterLink></component>
            <p class="meta"><span>{{ item.field }}</span><time :datetime="item.date">{{ formatDate(item.date) }}</time></p>
          </div>
          <EveningSky class="exchange" :days="item.term.days">
            <p class="ask"><template v-for="part in sentences(item.ask)" :key="part"><span>{{ part }}</span>{{ ' ' }}</template></p>
            <p class="answer"><span class="term">{{ item.term.n }} {{ item.term.unit }}</span> <span class="note">{{ item.term.note }}.</span></p>
          </EveningSky>
        </article>
      </section>

      <section class="urgent" aria-labelledby="b8-urgent">
        <h2 id="b8-urgent" class="ask">A&nbsp;jeśli termin mija jutro?</h2>
        <p class="answer">Proszę dzwonić. <a :href="PHONE.href">{{ PHONE.label }}</a></p>
      </section>
    </main>
  </div>
</template>

<style scoped>
.b8 {
  --dusk: #35505e;
  --fog: #eef1ec;
  --lantern: #f0b45c;
  --ink: #14222a;
  --haze: #cdd8da; /* fog, a little darker, for the quieter voice on the sky */
  --m: 72px; /* side margin, the same as in the header */
  --sun: clamp(230px, 30vw, 520px);
  --west: 60%;
  position: relative;
  overflow-x: clip;
  background: var(--fog);
  color: var(--ink);
  font-family: Commissioner, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Arial, sans-serif;
  font-size: 18px;
  line-height: 1.55;
}
.b8 *,
.b8 *::before {
  box-sizing: border-box;
}
/* resets without weight, so that any class below outranks them */
:where(.b8 :is(h1, h2, h3, p)) {
  margin: 0;
  font-weight: 400;
}
:where(.b8 a) {
  color: inherit;
}
.b8 :focus-visible {
  outline: 3px solid var(--lantern);
  outline-offset: 4px;
}
.top {
  position: absolute;
  inset: 0 0 auto;
  z-index: 3;
}

/* ── The two voices ── */
.ask,
.answer {
  position: relative;
}
.ask::before,
.answer::before {
  /* dialogue dashes, hanging in the margin so that the words line up */
  content: '— ';
  content: '— ' / ''; /* not read out */
  position: absolute;
  right: 100%;
  margin-right: 0.28em;
}
.ask {
  font-size: clamp(20px, 1.75vw, 28px);
  font-weight: 300;
  line-height: 1.4;
  text-wrap: balance;
}
.ask span {
  display: inline-block;
}
.answer {
  --term: min(8.6vw, 160px); /* letter size of the time limit */
  font-variation-settings: 'FLAR' 100;
  font-weight: 500;
  letter-spacing: -0.02em;
  line-height: 1.2;
}
.say,
.term {
  /* what he says, in large letters */
  display: block;
  font-variation-settings: 'FLAR' 100;
  font-weight: 500;
  line-height: 1;
  letter-spacing: -0.045em;
  text-indent: -0.04em;
  white-space: nowrap;
}
.term {
  font-size: var(--term);
}
.answer:has(.term)::before {
  /* the same dash; a letter-sized one would not fit the margin */
  content: '';
  top: calc(var(--term) * 0.58);
  width: clamp(16px, 2.6vw, 44px);
  height: clamp(3px, 0.3vw, 5px);
  margin-right: clamp(7px, 0.85vw, 14px);
  background: currentColor;
}
.note {
  display: block;
  max-width: 20em;
  margin-top: calc(var(--term) * 0.2); /* clear of the tails of "y" and "ę" */
  font-size: clamp(20px, 2vw, 34px);
  text-wrap: balance;
}
.meta {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 24px;
  color: var(--dusk);
  font-size: 16px;
}

/* ── Head of the list ── */
.head {
  padding: 168px var(--m) 0;
  background: var(--sky);
  color: var(--fog);
}
.say {
  font-size: min(12.6vw, 236px);
}
.head-lead {
  margin-top: clamp(20px, 2vw, 36px);
  font-size: clamp(19px, 1.6vw, 26px);
}

/* ── The list: strips of sky, and below each horizon the title of the post ── */
.entry {
  position: relative; /* the title's link covers the whole strip */
  display: flex;
  flex-direction: column-reverse;
}
.exchange {
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-height: calc(var(--sun) * 0.92 + 24px);
  padding: 56px var(--m);
  color: var(--fog);
}
.exchange > p {
  max-width: 54%;
}
.exchange .ask,
.post-sky .ask {
  color: var(--haze);
}
.exchange .answer,
.post-sky .answer {
  margin-top: 0.5em;
}
.ground {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 6px 48px;
  padding: 26px var(--m) 34px;
}
.title {
  font-size: clamp(24px, 2.1vw, 34px);
  font-variation-settings: 'FLAR' 100;
  font-weight: 600;
  letter-spacing: -0.015em;
  line-height: 1.25;
  text-wrap: balance;
}
.title a {
  text-decoration: underline transparent;
  text-decoration-thickness: 2px;
  text-underline-offset: 0.22em;
  transition: text-decoration-color 0.2s ease;
}
.entry:hover .title a {
  text-decoration-color: currentColor;
}
.title a::after {
  content: '';
  position: absolute;
  z-index: 1; /* over the sky as well */
  inset: 0;
}
.title a:focus-visible {
  outline: 0;
}
.title a:focus-visible::after {
  /* two rings, one for the sky and one for the ground */
  box-shadow: inset 0 0 0 4px var(--ink), inset 0 0 0 8px var(--lantern);
}
/* Pointed at, the sun comes up a little. */
.entry :deep(.place) {
  transition: transform 0.8s cubic-bezier(0.2, 0.7, 0.2, 1);
}
.entry:hover :deep(.place),
.entry:has(a:focus-visible) :deep(.place) {
  transform: translateY(-7%);
}

/* ── One post: the sky, and on the ground the text ── */
.post-sky {
  --sun: min(34vw, 62svh, 640px);
  --west: 57%; /* clear of the time limit */
  min-height: min(72svh, 860px);
  padding: 148px var(--m) clamp(56px, 6vw, 104px);
  color: var(--fog);
}
.all {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  font-weight: 600;
  text-decoration-thickness: 1px;
  text-underline-offset: 7px;
}
.post-sky .ask {
  max-width: 54%;
  margin-top: clamp(24px, 5svh, 72px);
}
.post-sky .answer {
  --term: min(11.4vw, 216px);
}
.post-sky .note {
  max-width: 17em;
  font-size: clamp(21px, 2.4vw, 42px);
}
.post-ground {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
  column-gap: 96px;
  padding: clamp(64px, 5.6vw, 104px) var(--m) clamp(72px, 7.4vw, 124px);
}
.post-head {
  position: sticky; /* the title stays while the text passes */
  top: 48px;
  align-self: start;
}
.post-title {
  max-width: 12em;
  font-size: clamp(36px, 3.7vw, 64px);
  font-variation-settings: 'FLAR' 100;
  font-weight: 500;
  line-height: 1.08;
  letter-spacing: -0.03em;
  text-wrap: balance;
}
.post-head .meta {
  margin-top: 28px;
}
.law {
  max-width: 24em;
  margin-top: 10px;
  color: var(--dusk);
  font-size: 16px;
  text-wrap: balance;
}
.post-lead {
  max-width: 24em;
  font-size: clamp(22px, 1.9vw, 30px);
  font-variation-settings: 'FLAR' 100;
  font-weight: 500;
  letter-spacing: -0.01em;
  line-height: 1.35;
  text-wrap: pretty;
}
.post-text :deep(.post-body) {
  max-width: 34em;
  margin-top: 28px;
  line-height: 1.65;
  text-wrap: pretty;
}
.post-text :deep(.post-body h2) {
  margin: 44px 0 0;
  font-size: 28px;
  font-variation-settings: 'FLAR' 100;
  font-weight: 600;
  letter-spacing: -0.015em;
  line-height: 1.2;
}
.post-text :deep(.post-body p) {
  margin: 14px 0 0;
}
.post-text :deep(.post-body ul) {
  margin: 14px 0 0;
  padding: 0;
  list-style: none;
}
.post-text :deep(.post-body li) {
  position: relative;
  padding-left: 34px;
}
.post-text :deep(.post-body li + li) {
  margin-top: 10px;
}
.post-text :deep(.post-body li)::before {
  /* the sun on the horizon */
  content: '';
  position: absolute;
  top: 0.55em;
  left: 0;
  width: 18px;
  height: 9px;
  border-radius: 9px 9px 0 0;
  background: var(--lantern);
}
.same {
  margin-top: 64px;
}
.same .ask {
  color: var(--dusk);
  font-weight: 400;
}
.same .answer {
  max-width: 17em;
  margin-top: 0.3em;
  font-size: clamp(26px, 2.4vw, 38px);
}
.act {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px 30px;
  margin-top: 32px;
}
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 62px;
  padding: 0 32px;
  border-radius: 20px 20px 20px 0; /* a speech bubble */
  background: var(--lantern);
  font-weight: 600;
  text-decoration: none;
  transition: background-color 0.2s ease;
}
.btn:hover {
  background: #f6c780;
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
.post-ground :focus-visible,
.urgent :focus-visible {
  outline-color: var(--ink);
}

/* ── Below a post: the other questions, two strips side by side ── */
.list--more {
  --sun: clamp(170px, 17vw, 300px);
  --west: 53%;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 32px;
  padding: 0 var(--m) clamp(72px, 7.4vw, 124px);
}
.more {
  grid-column: 1 / -1;
  font-size: 28px;
  font-variation-settings: 'FLAR' 100;
  font-weight: 600;
  letter-spacing: -0.015em;
}
.list--more .exchange {
  flex: 1;
  justify-content: flex-start;
  min-height: calc(var(--sun) * 0.92 + 130px);
  padding: 32px 32px 32px 60px;
}
.list--more .ask {
  max-width: none; /* the sun stays below it */
  font-size: 20px;
}
.list--more .ask span {
  display: block; /* two lines on every strip, so that the answers line up */
}
.list--more .answer {
  --term: clamp(48px, 4.4vw, 76px);
}
.list--more .answer::before {
  width: 24px;
  height: 3px;
  margin-right: 9px;
}
.list--more .note {
  display: none;
}
.list--more .ground {
  flex-direction: column;
  padding: 18px 0 0;
}
.list--more .title {
  font-size: 22px;
}

/* ── Urgent: the last question ── */
.urgent {
  padding: clamp(80px, 8.4vw, 136px) var(--m);
  background: var(--lantern);
}
.urgent .ask {
  font-weight: 400;
}
.urgent .answer {
  margin-top: 0.12em;
  font-size: clamp(38px, 7vw, 128px);
  line-height: 1.06;
  letter-spacing: -0.04em;
}
.urgent .answer::before {
  content: '';
  top: 0.66em;
  width: clamp(16px, 2.6vw, 44px);
  height: clamp(3px, 0.3vw, 5px);
  margin-right: clamp(7px, 0.85vw, 14px);
  background: currentColor;
}
.urgent a {
  display: block;
  width: fit-content;
  white-space: nowrap;
  text-decoration: none;
}
.urgent a:hover {
  text-decoration: underline;
  text-decoration-thickness: 0.045em;
  text-underline-offset: 0.12em;
}

/* ── Narrower ── */
@media (max-width: 1100px) {
  .list--more {
    grid-template-columns: minmax(0, 1fr);
  }
}
@media (max-width: 1000px) {
  .post-ground {
    grid-template-columns: minmax(0, 1fr);
    row-gap: 48px;
  }
  .post-head {
    position: static;
  }
}

/* ── Phones: the sun goes down below the words ── */
@media (max-width: 767.98px) {
  .b8 {
    --m: 20px;
    --sun: 62vw;
    --west: 26%;
    --fall: 14%; /* not over the words */
    font-size: 17px;
  }
  .head {
    padding-top: 136px;
  }
  .say {
    font-size: min(calc((100vw - 2 * var(--m)) / 5.92), 110px); /* the word fills the line */
  }
  .head-lead {
    max-width: 16em;
  }
  .answer,
  .post-sky .answer {
    --term: min(16.4vw, 116px);
  }
  .exchange,
  .post-sky {
    padding-right: var(--m);
    padding-bottom: calc(var(--up) * var(--sun) + 36px);
    padding-left: calc(var(--m) + 26px); /* room for the dashes */
  }
  .exchange {
    min-height: 0;
    padding-top: 48px;
  }
  .exchange > p,
  .post-sky .ask {
    max-width: none;
  }
  .ground {
    padding-block: 20px 24px;
  }
  .post-sky {
    --sun: 70vw;
    --west: 20%;
    min-height: 0;
    padding-top: 124px;
  }
  .post-sky .all {
    margin-left: -26px;
  }
  .post-ground {
    padding-block: 48px 64px;
  }
  .same {
    padding-left: 26px;
  }
  .list--more {
    --west: 36%;
  }
  .list--more .exchange {
    min-height: 0;
    padding: 28px 20px calc(var(--up) * var(--sun) + 28px) 46px;
  }
  .urgent {
    padding: 72px var(--m) 104px calc(var(--m) + 26px); /* room for the up button below */
  }
  .urgent .answer {
    font-size: min(10.4vw, 64px); /* the number fits the line */
  }
}
@media (prefers-reduced-motion: reduce) {
  .title a,
  .btn,
  .entry :deep(.place) {
    transition: none;
  }
}
</style>
