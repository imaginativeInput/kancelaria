<!--
  Przykład 12 · Wyjście: the blog, "Od progu" (/przyklad-12/blog, and /przyklad-12/blog/<slug> for
  one post). "Od progu" is said of what one does right from the start.

  The doors of the main page, numbered like the doors of flats, but with the time one has: every
  post is a door ajar. It opens further when the post is pointed at or reached with the keyboard,
  and in the post itself it stands open. The posts: components/blog/posts.js.
-->
<script setup>
import { computed } from 'vue';
import { RouterLink, useRoute } from 'vue-router';
import '../assets/h12/fonts/fonts.css';
import sky from '../assets/h12/chmury.webp';
import PostBody from '../components/blog/PostBody.vue';
import { DISCLAIMER, POSTS, findPost, formatDate } from '../components/blog/posts';
import { BLOG_SITES } from '../components/blog/sites';
import { SiteNavDesktop, SiteNavMobile } from '../components/nav';
import { CTA, PHONE } from '../components/nav/content';
import { useBodyBackground } from '../composables/useBodyBackground';
import { useIsMobile } from '../composables/useIsMobile';

const SITE = BLOG_SITES.p12;
const isMobile = useIsMobile();
useBodyBackground(isMobile, { desktop: '#C6DFEC', mobile: '#C6DFEC' });

const route = useRoute();
const post = computed(() => findPost(route.params.slug));
const others = computed(() => POSTS.filter((other) => other !== post.value));
const address = (of) => `${SITE.blog}/${of.slug}`;
const contact = { path: SITE.home, hash: CTA.href };
</script>

<template>
  <div class="b12" :style="{ '--clouds': `url(${sky})` }">
    <div class="top">
      <SiteNavMobile v-if="isMobile" theme="p12" :sections="SITE.sections" :blog="SITE.blog" :home="SITE.home" />
      <SiteNavDesktop v-else theme="p12" :sections="SITE.sections" :blog="SITE.blog" :home="SITE.home" />
    </div>

    <main>
      <template v-if="!post">
        <section class="room head">
          <h1 class="head-title">Od progu.</h1>
          <p class="head-lead">O terminach, po których drzwi się zamykają. Na każdych jest napisane, ile mają Państwo czasu.</p>
        </section>

        <section class="hall" aria-label="Wpisy">
          <article v-for="item in POSTS" :key="item.slug" class="entry">
            <div class="doorway">
              <div class="beyond"><p aria-hidden="true">Proszę wejść.</p></div>
              <p class="leaf"><span class="leaf-n">{{ item.term.n }}</span> <span class="leaf-unit">{{ item.term.unit }}</span></p>
            </div>
            <div class="entry-text">
              <p class="meta"><span>{{ item.field }}</span><time :datetime="item.date">{{ formatDate(item.date) }}</time></p>
              <h2><RouterLink :to="address(item)">{{ item.title }}</RouterLink></h2>
              <p class="entry-lead">{{ item.lead }}</p>
            </div>
          </article>
        </section>
      </template>

      <article v-else :key="post.slug">
        <header class="room post-head">
          <div class="post-intro">
            <p><RouterLink class="all" :to="SITE.blog">Wszystkie wpisy</RouterLink></p>
            <p class="meta"><span>{{ post.field }}</span><time :datetime="post.date">{{ formatDate(post.date) }}</time></p>
            <h1 class="post-title">{{ post.title }}</h1>
          </div>
          <div class="doorway doorway--open">
            <div class="beyond">
              <p class="term"><span class="leaf-n">{{ post.term.n }}</span> <span class="leaf-unit">{{ post.term.unit }}</span></p>
              <p class="term-note">{{ post.term.note }}</p>
            </div>
            <span class="leaf" aria-hidden="true"></span>
          </div>
        </header>

        <div class="post-text">
          <p class="post-lead">{{ post.lead }}</p>
          <PostBody :blocks="post.body" />
          <p class="law">Podstawa prawna: {{ post.law }}</p>
          <p class="fine">{{ DISCLAIMER }}</p>
          <nav class="more" aria-labelledby="b12-more">
            <h2 id="b12-more">Inne drzwi</h2>
            <ul>
              <li v-for="other in others" :key="other.slug">
                <RouterLink :to="address(other)"><span class="small-door" aria-hidden="true">{{ other.term.n }}</span><span>{{ other.title }}</span></RouterLink>
              </li>
            </ul>
          </nav>
        </div>
      </article>

      <section class="urgent" aria-labelledby="b12-urgent">
        <h2 id="b12-urgent">Proszę nie&nbsp;pukać. <br />Proszę dzwonić.</h2>
        <div>
          <p>Po zatrzymaniu lub tuż przed terminem liczy się każda godzina.</p>
          <p class="number"><a :href="PHONE.href">{{ PHONE.label }}</a></p>
          <RouterLink class="btn" :to="contact">{{ CTA.label }}</RouterLink>
        </div>
      </section>
    </main>
  </div>
</template>

<style scoped>
.b12 {
  --sky: #c6dfec;
  --umber: #2b1a12;
  --floor: #1d100a;
  --orange: #de6b2f;
  --orange-shade: #b9531f;
  --white: #f5fafc; /* clouds, and what lies behind the doors */
  --quiet: #50423a; /* umber on sky, for secondary text */
  --m: 72px; /* side margin, the same as in the header */
  --serif: 'Bagnard PL', Georgia, 'Times New Roman', serif;
  --door-h: clamp(300px, 26vw, 420px);
  position: relative;
  overflow-x: clip;
  background: var(--sky);
  color: var(--umber);
  font-family: 'Instrument Sans', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Arial, sans-serif;
  font-size: 18px;
  line-height: 1.5;
}
.b12 *,
.b12 *::before {
  box-sizing: border-box;
}
/* resets without weight, so that any class below outranks them */
:where(.b12 :is(h1, h2, p, ul)) {
  margin: 0;
  padding: 0;
  font-weight: 400;
  list-style: none;
}
:where(.b12 a) {
  color: inherit;
}
.b12 :focus-visible {
  outline: 3px solid currentColor;
  outline-offset: 4px;
}
.top {
  position: absolute;
  inset: 0 0 auto;
  z-index: 5;
}
.meta {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 24px;
  font-size: 16px;
}

/* ── The dark room at the top, with its floor ── */
.room {
  background: linear-gradient(var(--umber) calc(100% - 40px), var(--floor) 0);
  color: var(--sky);
}
.head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px 48px;
  padding: 168px var(--m) 88px;
}
.head-title {
  font: 400 clamp(72px, 11vw, 180px) / 0.86 var(--serif);
  letter-spacing: -0.025em;
}
.head-lead {
  max-width: 18em;
  font-size: clamp(19px, 1.5vw, 24px);
  line-height: 1.4;
  text-wrap: pretty;
}

/* ── Outside: the doors ── */
.hall {
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 40px clamp(32px, 5vw, 88px);
  padding: 56px var(--m) clamp(88px, 9vw, 144px);
}
.hall::before {
  /* the floor the doors stand on */
  content: '';
  position: absolute;
  top: calc(56px + var(--door-h));
  right: 0;
  left: 0;
  height: 2px;
  background: var(--umber);
}
.entry {
  position: relative; /* the title's link covers the door too */
}
.doorway {
  position: relative;
  height: var(--door-h);
  perspective: 1500px;
}
.beyond {
  height: 100%;
  overflow: hidden;
  background: var(--clouds) 40% 0 / auto 100%, var(--white);
  color: var(--umber);
}
.hall .beyond p {
  position: absolute;
  right: 16px;
  bottom: 20px;
  max-width: 4em;
  font: 400 clamp(24px, 2.4vw, 38px) / 1.04 var(--serif);
  text-align: right;
}
.hall .leaf {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  padding: clamp(20px, 2.4vw, 40px);
  background: var(--orange);
  color: var(--umber);
  transform: rotateY(-21deg);
  transform-origin: 0 50%;
  transition: transform 0.75s cubic-bezier(0.3, 0.75, 0.25, 1);
}
.hall .leaf::after {
  /* the knob */
  content: '';
  position: absolute;
  top: 55%;
  right: 9%;
  width: clamp(14px, 1.3vw, 20px);
  aspect-ratio: 1;
  border-radius: 50%;
  background: var(--umber);
}
.entry:hover .leaf,
.entry:has(a:focus-visible) .leaf {
  transform: rotateY(-58deg);
}
.leaf-n {
  font: 400 clamp(96px, 11vw, 190px) / 0.86 var(--serif);
  letter-spacing: -0.03em;
}
.leaf-unit {
  margin-top: 8px;
  font: 400 clamp(26px, 2.6vw, 44px) / 1 var(--serif);
}
.entry-text {
  padding-top: 40px;
}
.entry h2 {
  margin-top: 12px;
  font: 400 clamp(30px, 2.8vw, 46px) / 1.06 var(--serif);
  letter-spacing: -0.015em;
  text-wrap: balance;
}
.entry h2 a {
  text-decoration: underline transparent;
  text-decoration-thickness: 2px;
  text-underline-offset: 0.18em;
  transition: text-decoration-color 0.2s ease;
}
.entry:hover h2 a {
  text-decoration-color: currentColor;
}
.entry h2 a::after {
  content: '';
  position: absolute;
  inset: 0;
}
.entry-lead {
  margin-top: 14px;
  text-wrap: pretty;
}

/* ── One post: the door stands open ── */
.post-head {
  display: grid;
  grid-template-columns: minmax(0, 1fr) clamp(240px, 26vw, 380px);
  align-items: end;
  gap: 40px 72px;
  padding: 188px calc(var(--m) + 6vw) 40px var(--m); /* the floor under the door, room for its leaf */
}
.post-intro {
  padding-bottom: 56px;
}
.all {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  font-weight: 600;
  text-decoration-thickness: 1px;
  text-underline-offset: 7px;
}
.post-head .meta {
  margin-top: 40px;
}
.post-title {
  max-width: 13em;
  margin-top: 16px;
  font: 400 clamp(46px, 6vw, 108px) / 0.98 var(--serif);
  letter-spacing: -0.025em;
  text-wrap: balance;
}
.doorway--open {
  height: clamp(380px, 36vw, 520px);
}
.doorway--open .beyond {
  padding: clamp(36px, 3.4vw, 56px) clamp(20px, 2.2vw, 36px);
}
.term {
  display: flex;
  flex-direction: column;
}
.term-note {
  max-width: 11em;
  margin-top: 16px;
  font-size: clamp(17px, 1.3vw, 20px);
  font-weight: 600;
  line-height: 1.35;
}
.doorway--open .leaf {
  position: absolute;
  inset: 0;
  background: var(--orange-shade);
  transform: rotateY(104deg);
  transform-origin: 100% 50%;
  animation: b12-open 1.5s cubic-bezier(0.3, 0.75, 0.25, 1) 0.25s backwards;
}
@keyframes b12-open {
  from {
    background: var(--orange);
    transform: rotateY(0deg);
  }
}
.post-text {
  padding: clamp(56px, 6vw, 104px) var(--m) clamp(88px, 9vw, 144px);
}
.post-text > * {
  max-width: 36em;
}
.post-lead {
  max-width: 28em;
  font-size: clamp(23px, 2.2vw, 33px);
  letter-spacing: -0.02em;
  line-height: 1.35;
  text-wrap: pretty;
}
.post-text :deep(.post-body h2) {
  margin: 56px 0 0;
  font: 400 clamp(30px, 2.8vw, 44px) / 1.05 var(--serif);
  letter-spacing: -0.01em;
}
.post-text :deep(.post-body p) {
  margin: 16px 0 0;
}
.post-lead + .post-body {
  margin-top: 24px;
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
  /* a small door ajar */
  content: '';
  position: absolute;
  top: 0.3em;
  left: 2px;
  width: 11px;
  height: 1.05em;
  background: var(--orange);
  clip-path: polygon(0 0, 100% 12%, 100% 88%, 0 100%);
}
.law {
  margin-top: 48px;
  padding-top: 20px;
  border-top: 2px solid var(--umber);
  font-size: 16px;
}
.fine {
  margin-top: 8px;
  color: var(--quiet);
  font-size: 16px;
}
.more {
  margin-top: 64px;
}
.more h2 {
  font: 400 clamp(30px, 2.8vw, 44px) / 1.05 var(--serif);
}
.more li {
  margin-top: 16px;
}
.more a {
  display: flex;
  align-items: center;
  gap: 20px;
  text-decoration: none;
}
.small-door {
  display: flex;
  flex: none;
  align-items: flex-start;
  justify-content: center;
  width: 52px;
  height: 76px;
  padding-top: 16px;
  background: var(--orange);
  font: 400 26px / 1 var(--serif);
}
.more a > span:last-child {
  text-decoration: underline transparent;
  text-underline-offset: 6px;
}
.more a:hover > span:last-child {
  text-decoration-color: currentColor;
}

/* ── Urgent ── */
.urgent {
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  align-items: end;
  gap: 32px 48px;
  padding: clamp(64px, 7.4vw, 128px) var(--m);
  background: var(--umber);
  color: var(--sky);
}
.urgent h2 {
  font: 400 clamp(46px, 6.1vw, 112px) / 0.98 var(--serif);
  letter-spacing: -0.025em;
}
.urgent p {
  max-width: 20em;
  font-size: clamp(18px, 1.5vw, 24px);
}
.urgent .number {
  margin-top: 16px;
  color: var(--orange);
  font-size: clamp(32px, 3.3vw, 56px);
  font-weight: 600;
  letter-spacing: -0.03em;
  white-space: nowrap;
}
.number a {
  text-decoration-thickness: 1px;
  text-underline-offset: 7px;
}
.number a:hover {
  text-decoration-thickness: 3px;
}
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 58px;
  margin-top: 28px;
  padding: 0 30px;
  background: var(--orange);
  color: var(--umber);
  font-weight: 600;
  text-decoration: none;
  transition: background-color 0.2s ease;
}
.btn:hover {
  background: var(--white);
}

/* ── Up to 1000 px: the doors stand one below the other, the text beside each ── */
@media (max-width: 1000px) {
  .hall {
    grid-template-columns: minmax(0, 1fr);
    row-gap: 56px;
    padding-top: 56px;
  }
  .hall::before {
    display: none;
  }
  .entry {
    display: grid;
    grid-template-columns: clamp(110px, 24vw, 200px) minmax(0, 1fr);
    align-items: start;
    column-gap: clamp(36px, 6vw, 64px);
  }
  .hall .doorway {
    height: clamp(200px, 42vw, 340px);
    border-bottom: 2px solid var(--umber);
  }
  .hall .leaf {
    padding: 14px;
  }
  .hall .beyond p {
    display: none;
  }
  .hall .leaf-n {
    font-size: clamp(52px, 11vw, 100px);
  }
  .hall .leaf-unit {
    font-size: clamp(17px, 3vw, 28px);
  }
  .entry-text {
    padding-top: 0;
  }
  .post-head,
  .urgent {
    grid-template-columns: minmax(0, 1fr);
  }
  .post-intro {
    padding-bottom: 0;
  }
  .doorway--open {
    width: min(100%, 300px);
    height: 400px;
  }
}

/* ── Phones ── */
@media (max-width: 767.98px) {
  .b12 {
    --m: 20px;
    font-size: 17px;
  }
  .head {
    padding-top: 136px;
    padding-bottom: 88px;
  }
  .head-title {
    font-size: 19vw;
  }
  .entry h2 {
    font-size: 27px;
  }
  .post-head {
    padding: 124px var(--m) 40px;
  }
  .post-title {
    font-size: min(46px, 12vw);
  }
  .doorway--open {
    width: 70%;
    height: 340px;
  }
  .urgent {
    padding-bottom: 104px; /* room for the up button */
  }
}
/* narrow phones: a narrower door leaves the title its room */
@media (max-width: 420px) {
  .entry {
    grid-template-columns: 84px minmax(0, 1fr);
    column-gap: 26px;
  }
  .hall .leaf {
    padding: 10px;
  }
  .hall .leaf::after {
    width: 10px;
  }
  .hall .leaf-n {
    font-size: 48px;
  }
  .hall .leaf-unit {
    font-size: 15px;
  }
  .entry h2 {
    font-size: 24px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .hall .leaf,
  .entry h2 a,
  .btn {
    transition: none;
  }
  .doorway--open .leaf {
    animation: none;
  }
}
</style>
