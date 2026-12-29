<!--
  Przykład 7 · Nitka: the blog, "Wątki" (/przyklad-7/blog, and /przyklad-7/blog/<slug> for one
  post). "Wątek" is a thread, and also the matter one is talking about.

  The red thread of the main page starts again at a full stop after the heading. In the list it
  ties a loop round the time limit of every post, as one ties a knot to remember. In a post it
  loops round that one limit and runs on down the margin. Either way it is wound into a ball at the
  end of the page. The thread: components/thread. The posts: components/blog/posts.js.
-->
<script setup>
import '../assets/h7/fonts/fonts.css';
import { computed, ref } from 'vue';
import { RouterLink, useRoute } from 'vue-router';
import PostBody from '../components/blog/PostBody.vue';
import { DISCLAIMER, POSTS, findPost, formatDate } from '../components/blog/posts';
import { BLOG_SITES } from '../components/blog/sites';
import { SiteNavDesktop, SiteNavMobile } from '../components/nav';
import { CTA, PHONE } from '../components/nav/content';
import ThreadBall from '../components/thread/ThreadBall.vue';
import ThreadLine from '../components/thread/ThreadLine.vue';
import { BALL, draw } from '../components/thread/geometry';
import { useBodyBackground } from '../composables/useBodyBackground';
import { useIsMobile } from '../composables/useIsMobile';

const SITE = BLOG_SITES.p7;
const isMobile = useIsMobile();
useBodyBackground(isMobile, { desktop: '#E3EBE6', mobile: '#E3EBE6' });

const route = useRoute();
const post = computed(() => findPost(route.params.slug));
const others = computed(() => POSTS.filter((other) => other !== post.value));
const address = (of) => `${SITE.blog}/${of.slug}`;
const contact = { path: SITE.home, hash: CTA.href };

/* ── The thread ── */
const dot = ref(null);
const terms = ref([]); // the time limits of the list
const mark = ref(null); // the time limit of a post
const ballBox = ref(null);

const narrow = (w) => w < 768;
const right = (w) => w - (narrow(w) ? 10 : 36); // where the thread runs down in the right margin

// A loop tied round a box by hand, once round and a little more. In on the side the thread comes
// from, heading down: the left, or on a phone the right, where the margin is.
function loop(box, w) {
  const [rx, ry] = [box.w / 2 + (narrow(w) ? 8 : 26), box.h / 2 + (narrow(w) ? 10 : 18)];
  return (t) => {
    const round = t * Math.PI * 2 * 1.14;
    const a = narrow(w) ? round : Math.PI - round;
    const grow = 1 + 0.08 * t; // so that the second round does not lie on the first
    return [box.cx + rx * grow * Math.cos(a), box.cy + ry * grow * Math.sin(a) + 6 * t];
  };
}

// From the dot after the heading, round each box in turn, and out of the bottom of the section.
function through(boxes, w, h) {
  if (!dot.value || !boxes.length) return null;
  const d = dot.value.getBoundingClientRect();
  const first = boxes[0];
  const top = dot.value.closest('section, article').getBoundingClientRect();
  const thread = draw(d.left - top.left + d.width / 2, d.top - top.top + d.height / 2, 0);
  boxes.forEach((box, i) => {
    // on a phone the thread keeps to the margin between the loops, clear of the text
    if (narrow(w)) thread.to(right(w), i ? box.y - 44 : Math.min(first.y - 44, d.bottom - top.top + 40), 90, 0.55);
    thread.along(loop(box, w), 60, 0.5);
    if (narrow(w)) thread.to(right(w), box.bottom + 40, 90, 0.5);
  });
  if (!narrow(w)) thread.to(right(w), boxes.at(-1).bottom + 90, 90, 0.5);
  return thread.to(right(w), h, 90);
}

const listThread = ({ w, h }, at) => through(terms.value.map(at).sort((a, b) => a.y - b.y), w, h);
const postThread = ({ w, h }, at) => (mark.value ? through([at(mark.value)], w, h) : null);

// Out of the margin and into the ball.
function endThread({ w }, at) {
  if (!ballBox.value) return null;
  const b = at(ballBox.value);
  const k = b.w / 400;
  const thread = draw(right(w), 0, 90);
  if (narrow(w)) thread.to(right(w), b.y - 60, 90);
  return thread.to(b.x - 16, b.y + 12, 90, 0.5).to(b.x + BALL.end.x * k, b.y + BALL.end.y * k, BALL.end.angle, 0.55);
}
</script>

<template>
  <div class="b7">
    <SiteNavMobile v-if="isMobile" theme="p7" :sections="SITE.sections" :blog="SITE.blog" :home="SITE.home" />
    <SiteNavDesktop v-else theme="p7" :sections="SITE.sections" :blog="SITE.blog" :home="SITE.home" />

    <main>
      <section v-if="!post" class="list pad">
        <ThreadLine :build="listThread" :seconds="3" :delay="0.2" />
        <h1 class="title">Wątki<span ref="dot" class="dot"></span></h1>
        <p class="intro">Splątane sprawy po jednej nitce. W&nbsp;każdym wpisie: co się stało i&nbsp;ile jest czasu.</p>
        <ul class="posts">
          <li v-for="item in POSTS" :key="item.slug">
            <article class="entry">
              <div class="entry-text">
                <p class="meta"><span>{{ item.field }}</span><time :datetime="item.date">{{ formatDate(item.date) }}</time></p>
                <h2><RouterLink :to="address(item)">{{ item.title }}</RouterLink></h2>
                <p class="entry-lead">{{ item.lead }}</p>
              </div>
              <div class="term-cell">
                <p ref="terms" class="term"><span class="term-n">{{ item.term.n }}</span> <span class="term-unit">{{ item.term.unit }}</span></p>
              </div>
            </article>
          </li>
        </ul>
      </section>

      <article v-else :key="post.slug" class="post pad">
        <ThreadLine :build="postThread" :seconds="2.4" />
        <header class="post-head">
          <p><RouterLink class="all" :to="SITE.blog">Wszystkie wątki</RouterLink></p>
          <p class="meta"><span>{{ post.field }}</span><time :datetime="post.date">{{ formatDate(post.date) }}</time></p>
          <h1 class="post-title">{{ post.title }}<span ref="dot" class="dot"></span></h1>
          <p class="post-lead">{{ post.lead }}</p>
        </header>

        <aside class="post-side">
          <div class="term-cell">
            <p ref="mark" class="term"><span class="term-n">{{ post.term.n }}</span> <span class="term-unit">{{ post.term.unit }}</span></p>
          </div>
          <p class="term-note">{{ post.term.note }}</p>
          <p class="law">Podstawa prawna: {{ post.law }}</p>
        </aside>

        <div class="post-text">
          <PostBody :blocks="post.body" />
          <p class="fine">{{ DISCLAIMER }}</p>
          <nav class="more" aria-labelledby="b7-more">
            <h2 id="b7-more">Inne wątki</h2>
            <ul>
              <li v-for="other in others" :key="other.slug"><RouterLink :to="address(other)">{{ other.title }}</RouterLink></li>
            </ul>
          </nav>
        </div>
      </article>

      <section class="end pad" aria-labelledby="b7-end">
        <ThreadLine :build="endThread" :seconds="1.4" />
        <div class="end-text">
          <h2 id="b7-end">Podobna sprawa? <br />Rozplączmy ją.</h2>
          <div class="act">
            <RouterLink class="btn" :to="contact">{{ CTA.label }}</RouterLink>
            <a class="tel" :href="PHONE.href">{{ PHONE.label }}</a>
          </div>
        </div>
        <div ref="ballBox" class="ball-box"><ThreadBall /></div>
      </section>
    </main>
  </div>
</template>

<style scoped>
.b7 {
  --mist: #e3ebe6;
  --pine: #17332c;
  --poppy: #cf4526;
  --poppy-dark: #b23a1e;
  --muted: #48625a; /* pine, softened, for second-rank text on mist */
  --m: 72px; /* side margin, the same as in the header */
  --thread: var(--poppy);
  --thread-width: 3px;
  overflow-x: clip;
  background: var(--mist);
  color: var(--pine);
  font-family: Ysabeau, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Arial, sans-serif;
  font-size: 20px;
  font-variant-numeric: lining-nums;
  font-weight: 450;
  line-height: 1.5;
}
.b7 *,
.b7 *::before {
  box-sizing: border-box;
}
/* resets without weight, so that any class below outranks them */
:where(.b7 :is(h1, h2, p, ul)) {
  margin: 0;
  padding: 0;
  list-style: none;
}
:where(.b7 a) {
  color: inherit;
}
.b7 :focus-visible {
  outline: 3px solid var(--pine);
  outline-offset: 4px;
}
.pad {
  position: relative;
  padding-inline: var(--m);
}
.pad > :not(.thread) {
  position: relative;
  z-index: 1;
}
.dot {
  display: inline-block;
  width: 0.105em;
  height: 0.105em;
  margin-left: 0.06em;
  border-radius: 50%;
  background: var(--poppy);
}
.meta {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 24px;
  color: var(--muted);
  font-size: 19px;
}
.term {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 7em;
  line-height: 1;
}
.term-n {
  font-size: clamp(80px, 8vw, 128px);
  font-weight: 300;
  line-height: 0.92;
}
.term-unit {
  font-size: 25px;
}
.term-cell {
  display: flex;
  justify-content: center;
}

/* ── The list ── */
.list {
  padding-block: clamp(20px, 3vw, 48px) clamp(40px, 5vw, 80px);
}
.title {
  font-size: clamp(96px, 13vw, 208px);
  font-weight: 300;
  line-height: 0.96;
  letter-spacing: -0.03em;
}
.intro {
  max-width: 22em;
  margin-top: clamp(32px, 3.6vw, 56px); /* clear of the tail of the "ą" */
  font-size: clamp(20px, 1.8vw, 25px);
  text-wrap: pretty;
}
.posts {
  margin-top: clamp(56px, 6vw, 96px);
}
.posts li + li {
  margin-top: clamp(40px, 4vw, 64px);
}
.entry {
  position: relative; /* the title's link covers the whole entry */
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 300px);
  align-items: center;
  column-gap: 72px;
  min-height: 230px;
}
.entry h2 {
  max-width: 17em;
  margin-top: 10px;
  font-size: clamp(34px, 3.7vw, 60px);
  font-weight: 300;
  line-height: 1.1;
  letter-spacing: -0.01em;
  text-wrap: balance;
}
.entry h2 a {
  text-decoration: underline transparent;
  text-decoration-thickness: 2px;
  text-underline-offset: 0.16em;
  transition: text-decoration-color 0.2s ease;
}
.entry:hover h2 a {
  text-decoration-color: var(--poppy);
}
.entry h2 a::after {
  content: '';
  position: absolute;
  inset: 0;
}
.entry-lead {
  max-width: 30em;
  margin-top: 16px;
  text-wrap: pretty;
}

/* ── One post ── */
.post {
  display: grid;
  grid-template: 'head head' 'text side' / minmax(0, 1fr) minmax(0, 300px);
  column-gap: 96px;
  padding-block: clamp(20px, 3vw, 48px) clamp(72px, 7vw, 120px);
}
.post-head {
  grid-area: head;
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
  margin-top: 32px;
}
.post-title {
  max-width: 14em;
  margin-top: 8px;
  font-size: clamp(42px, 6vw, 100px);
  font-weight: 300;
  line-height: 1.04;
  letter-spacing: -0.02em;
}
.post-lead {
  max-width: 28em;
  margin-top: 28px;
  font-size: clamp(22px, 2vw, 28px);
  line-height: 1.45;
  text-wrap: pretty;
}
.post-side {
  grid-area: side;
  padding-top: 64px;
  text-align: center;
}
.post-side .term {
  padding-block: 8px;
}
.term-note {
  margin-top: 56px;
  text-wrap: balance;
}
.law {
  margin-top: 24px;
  color: var(--muted);
  font-size: 18px;
  text-wrap: balance;
}
.post-text {
  grid-area: text;
  padding-top: 24px;
}
.post-text :deep(.post-body) {
  max-width: 33em;
  line-height: 1.6;
}
.post-text :deep(.post-body h2) {
  margin: 48px 0 0;
  font-size: 34px;
  font-weight: 400;
  line-height: 1.15;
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
  padding-left: 30px;
}
.post-text :deep(.post-body li + li) {
  margin-top: 10px;
}
.post-text :deep(.post-body li)::before {
  /* a knot */
  content: '';
  position: absolute;
  top: 0.55em;
  left: 2px;
  width: 11px;
  height: 11px;
  border: 2px solid var(--poppy);
  border-radius: 50%;
}
.fine {
  max-width: 34em;
  margin-top: 40px;
  color: var(--muted);
  font-size: 18px;
}
.more {
  max-width: 33em;
  margin-top: 56px;
}
.more h2 {
  font-size: 34px;
  font-weight: 400;
}
.more li {
  margin-top: 8px;
}
.more a {
  display: inline-block;
  padding-block: 6px;
  text-decoration-color: var(--poppy);
  text-decoration-thickness: 1px;
  text-underline-offset: 6px;
}
.more a:hover {
  text-decoration-thickness: 3px;
}

/* ── The end of the thread ── */
.end {
  --thread-ground: var(--pine);
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  column-gap: 72px;
  padding-block: clamp(88px, 9vw, 144px) clamp(72px, 7vw, 112px);
  background: var(--pine);
  color: var(--mist);
}
.end h2 {
  font-size: clamp(42px, 5.4vw, 92px);
  font-weight: 300;
  line-height: 1.05;
  letter-spacing: -0.015em;
}
.act {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px 30px;
  margin-top: 40px;
}
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 62px;
  padding: 0 36px 2px;
  border-radius: 999px;
  background: var(--poppy);
  color: #fff;
  font-size: 21px;
  font-weight: 600;
  text-decoration: none;
  transition: background-color 0.2s ease;
}
.btn:hover {
  background: var(--poppy-dark);
}
.tel {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  font-size: 23px;
  font-weight: 600;
  text-decoration-thickness: 1px;
  text-underline-offset: 7px;
}
.end :focus-visible {
  outline-color: var(--mist);
}
.ball-box {
  width: clamp(200px, 24vw, 340px);
  margin-right: 24px;
}

/* ── Tablets ── */
@media (max-width: 1000px) {
  .entry {
    grid-template-columns: minmax(0, 1fr) minmax(0, 210px);
    column-gap: 40px;
  }
  .post {
    grid-template-columns: minmax(0, 1fr) minmax(0, 220px);
    column-gap: 48px;
  }
}

/* ── Phones: the time limit stands above the text, the thread keeps to the right margin ── */
@media (max-width: 767.98px) {
  .b7 {
    --m: 20px;
    --thread-width: 2.5px;
    font-size: 19px;
  }
  .title {
    font-size: min(27vw, 128px);
  }
  .intro,
  .entry-text,
  .post-head,
  .post-text,
  .post-side {
    padding-right: 20px;
  }
  .entry {
    display: flex;
    flex-direction: column-reverse;
    align-items: stretch;
    min-height: 0;
  }
  .entry .term-cell {
    justify-content: flex-end;
    margin-bottom: 36px;
    padding-right: 30px;
  }
  .term {
    min-width: 6em;
  }
  .term-n {
    font-size: 72px;
  }
  .term-unit {
    font-size: 21px;
  }
  .post {
    display: block;
  }
  .post-side {
    padding-top: 48px;
  }
  .post-side .term-cell {
    justify-content: flex-end;
    padding-right: 10px;
  }
  .term-note {
    margin-top: 40px;
    text-align: left;
  }
  .law {
    text-align: left;
  }
  .end {
    display: block;
    padding-bottom: 104px; /* room for the up button */
  }
  .end-text {
    padding-right: 20px;
  }
  .ball-box {
    width: 220px;
    margin: 72px auto 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .entry h2 a,
  .btn {
    transition: none;
  }
}
</style>
