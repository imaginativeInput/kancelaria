<!--
  Przykład 6 · Toga

  "Sprawa ma dwie strony": the page has a white and a black half, and the advocate stands on the
  line between them. The photos are black and white; only the żabot, the green cloth an advocate
  wears with the robe, keeps its colour. The same green marks what can be pressed.

  Colours, 60 / 30 / 10: white, black, żabot green. No others.
  One markup for all widths; only the header differs (phone or desktop).
  Przykład 6b (Przyklad6b.vue) is this page with other `photos`, in natural colours.
  Pictures: scripts/jakub-photos.py. Two are not of him: the signature under "Na piśmie" and the
  seal under "W tajemnicy" (both in assets/h6) are CC0 photos, made black and white:
  https://www.rawpixel.com/image/5940901 and https://www.rawpixel.com/image/8717910
-->
<script setup>
import '../assets/h6/fonts/fonts.css';
import { ref, shallowRef } from 'vue';
import { BLOG_SITES } from '../components/blog/sites';
import ContactForm from '../components/contact/ContactForm.vue';
import { SiteNavDesktop, SiteNavMobile } from '../components/nav';
import { ADDRESS, CTA, EMAIL, PHONE } from '../components/nav/content';
import { useBodyBackground } from '../composables/useBodyBackground';
import { useInView } from '../composables/useInView';
import { useIsMobile } from '../composables/useIsMobile';
import paper from '../assets/h6/na-pismie.webp';
import seal from '../assets/h6/w-tajemnicy.webp';
import portrait from '../assets/team/jakub-noir-smooth.webp';
import detailWatch from '../assets/team/detal-zegarek.webp';

const { site, photos } = defineProps({
  site: { type: String, default: 'p6' }, // key of BLOG_SITES
  photos: { type: Object, default: () => ({ portrait, paper, detailWatch, seal }) },
});

const isMobile = useIsMobile();
useBodyBackground(isMobile, { desktop: '#FFFFFF', mobile: '#FFFFFF' });
// The menu lists the sections of this page named in components/blog/sites.js, and the blog.
const SITE = BLOG_SITES[site];

// One sentence names the fields of law. Each field can be pressed; the line below then says what
// it covers. `after` stays on the same line as the word.
const SENTENCE = [
  { text: 'Zajmuję się prawem ' },
  { word: 'karnym', after: ',', covers: 'Obrona i reprezentowanie pokrzywdzonych, od zatrzymania po wyrok.' },
  { text: ' ' },
  { word: 'cywilnym', after: ',', covers: 'Umowy, długi, odszkodowania.' },
  { text: ' ' },
  { word: 'spadkowym', after: '', covers: 'Testament, dział spadku, zachowek.' },
  { text: ' i\u00a0' },
  { word: 'rodzinnym', after: '', covers: 'Rozwód, opieka nad dziećmi, alimenty, podział majątku.' },
  { text: ' oraz sprawami dotyczącymi ' },
  { word: 'nieruchomości', after: '.', covers: 'Zakup, najem, współwłasność.' },
];
const chosen = shallowRef(SENTENCE[1]);

const RULES = [
  { title: 'Jeden adwokat.', text: 'Od początku do końca rozmawiają Państwo ze mną.', img: photos.portrait, face: true },
  { title: 'Na piśmie.', text: 'Zakres i wynagrodzenie ustalamy, zanim zacznę.', img: photos.paper },
  { title: 'Dwa dni.', text: 'Odpowiadam najpóźniej po dwóch dniach roboczych.', img: photos.detailWatch },
  { title: 'W tajemnicy.', text: 'Obowiązuje mnie tajemnica adwokacka.', img: photos.seal },
];

// Folds of the żabot: from wide to narrow, fanning out downwards. x in % of the picture.
const FOLDS = (() => {
  const widths = [12, 10, 8.4, 7, 5.9, 5, 4.3, 3.7, 3.2, 2.8, 2.5];
  const total = widths.reduce((sum, w) => sum + w, 0);
  let at = 0;
  return widths.map((w) => {
    const edge = (x, from, to) => (from + (x / total) * (to - from)).toFixed(2);
    const points = [[at, 13, 92, 0], [at + w, 13, 92, 0], [at + w, 0, 100, 100], [at, 0, 100, 100]];
    at += w;
    return points.map(([x, from, to, y]) => `${edge(x, from, to)},${y}`).join(' ');
  });
})();
const urgent = ref(null);
const unfolded = useInView(urgent, '-25%');
</script>

<template>
  <div class="p6">
    <div class="top">
      <SiteNavMobile v-if="isMobile" theme="p6" :sections="SITE.sections" :blog="SITE.blog" />
      <SiteNavDesktop v-else theme="p6" :sections="SITE.sections" :blog="SITE.blog" />
    </div>

    <main>
      <section class="hero">
        <p class="say">
          <span class="say-a wide">Sprawa <br />ma dwie <br />strony.</span>
          <span class="say-b wide">Stoję <br />po Państwa <br />stronie.</span>
        </p>
        <div class="stage"><img class="portrait" :src="photos.portrait" width="1110" height="1898" alt="Adwokat Jakub Pyszyński w todze z zielonym żabotem" fetchpriority="high" /></div>
        <div class="who">
          <h1>Kancelaria&nbsp;Adwokacka Piaseczno</h1>
          <p>Pomagam osobom prywatnym i&nbsp;małym firmom. W&nbsp;kancelarii lub online.</p>
        </div>
        <div class="act">
          <a class="btn" :href="CTA.href">{{ CTA.label }}</a>
          <a class="tel" :href="PHONE.href">{{ PHONE.label }}</a>
        </div>
      </section>

      <section id="kancelaria" class="fields pad" aria-label="Kancelaria">
        <h2 class="sentence wide"><template v-for="part in SENTENCE" :key="part.word ?? part.text"><span v-if="part.word" class="nowrap"><button type="button" class="word" :aria-pressed="chosen === part" @click="chosen = part">{{ part.word }}</button>{{ part.after }}</span><template v-else>{{ part.text }}</template></template></h2>
        <p class="covers" aria-live="polite"><span :key="chosen.word" class="covers-in">{{ chosen.covers }}</span></p>
      </section>

      <section id="zasady" class="rules pad" aria-labelledby="p6-rules">
        <h2 id="p6-rules" class="h2 wide">Cztery zasady</h2>
        <ul class="rules-list">
          <li v-for="rule in RULES" :key="rule.title" class="rule">
            <div class="tile"><img :class="{ face: rule.face }" :src="rule.img" width="660" height="880" alt="" loading="lazy" decoding="async" /></div>
            <h3 class="rule-title wide">{{ rule.title }}</h3>
            <p>{{ rule.text }}</p>
          </li>
        </ul>
      </section>

      <section ref="urgent" class="urgent pad" :class="{ 'is-open': unfolded }" aria-labelledby="p6-urgent">
        <svg class="folds" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="p6-fold">
              <stop offset="0" stop-color="#000" stop-opacity="0.42" />
              <stop offset="0.1" stop-color="#000" stop-opacity="0.2" />
              <stop offset="0.42" stop-color="#000" stop-opacity="0.04" />
              <stop offset="1" stop-color="#fff" stop-opacity="0.07" />
            </linearGradient>
            <linearGradient id="p6-flat">
              <stop offset="0" stop-color="#fff" stop-opacity="0" />
              <stop offset="1" stop-color="#fff" stop-opacity="0.07" />
            </linearGradient>
          </defs>
          <polygon v-for="(points, i) in FOLDS" :key="points" :points="points" :fill="i ? 'url(#p6-fold)' : 'url(#p6-flat)'" />
        </svg>
        <h2 id="p6-urgent" class="urgent-title">Sprawa pilna, na przykład po zatrzymaniu?</h2>
        <a class="urgent-tel wide" :href="PHONE.href"><span>Proszę dzwonić.</span> <span>{{ PHONE.label }}</span></a>
      </section>

      <section id="kontakt" class="contact" aria-labelledby="p6-contact">
        <div class="contact-info">
          <h2 id="p6-contact" class="h2 wide">Kontakt</h2>
          <address>
            <p><a class="big" :href="PHONE.href">{{ PHONE.label }}</a></p>
            <p><a class="big" :href="EMAIL.href">kancelaria.jakubpyszynski<wbr />@gmail.com</a></p>
            <p>ul.&nbsp;Kościuszki&nbsp;33, lokal&nbsp;117<br />05-500 Piaseczno<br /><a :href="ADDRESS.href" target="_blank" rel="noopener">Pokaż na mapie</a></p>
            <p>pon.–pt. 9:00–17:00</p>
          </address>
          <p class="note">Nigdy nie proszę o&nbsp;kod przez telefon i&nbsp;nie wysyłam dokumentów w&nbsp;załącznikach.</p>
        </div>
        <div class="contact-form"><ContactForm /></div>
      </section>
    </main>
  </div>
</template>

<style scoped>
.p6 {
  --white: #fff;
  --black: #000;
  --green: #1e7460;
  --green-dark: #185f4f;
  --grey: #595959; /* black at 65 %, for second-rank text on white */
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
.p6 *,
.p6 *::before {
  box-sizing: border-box;
}
/* resets without weight, so that any class below outranks them */
:where(.p6 :is(h1, h2, h3, p, ul, address)) {
  margin: 0;
  padding: 0;
  font-style: normal;
  list-style: none;
}
:where(.p6 a) {
  color: inherit;
}
.p6 :focus-visible {
  outline: 3px solid var(--green);
  outline-offset: 4px;
}
.pad {
  padding-inline: var(--m);
}
.wide {
  font-weight: 600;
  font-stretch: 116%;
  letter-spacing: -0.035em;
}
.h2 {
  font-size: clamp(40px, 5vw, 76px);
  line-height: 1;
}

/* The header lies across both halves. It is white; `difference` turns it black on white. */
.top {
  position: absolute;
  inset: 0 0 auto;
  z-index: 3;
  mix-blend-mode: difference;
}

/* ── Hero: four corners around the figure, which stands on the line ── */
.hero {
  --figure: clamp(430px, min(45vw, 72svh), 860px);
  position: relative;
  display: grid;
  grid-template: auto 1fr / 1fr auto;
  height: clamp(720px, 100svh, 1120px);
  padding: 148px var(--m) 56px;
  overflow: hidden;
}
.hero::before {
  content: '';
  position: absolute;
  inset: 0 0 0 50%;
  z-index: -1;
  background: var(--black);
  transform-origin: 100% 50%;
  animation: p6-side 0.9s cubic-bezier(0.7, 0, 0.2, 1) backwards;
}
@keyframes p6-side {
  from {
    transform: scaleX(0);
  }
}
.say {
  display: contents;
  font-size: clamp(42px, 5.9vw, 118px);
  line-height: 0.98;
}
.say span {
  z-index: 1;
  white-space: nowrap;
}
.say-a {
  grid-area: 1 / 1;
}
.say-b {
  grid-area: 1 / 2;
  color: var(--white);
}
.stage {
  position: absolute;
  inset: 116px 0 0;
}
.portrait {
  position: absolute;
  top: 0;
  left: 50%;
  width: var(--figure);
  height: auto;
  max-width: none;
  translate: -47.9% 0; /* his nose, not the middle of the picture, sits on the line */
}
.who,
.act {
  position: relative;
  z-index: 1;
  align-self: end;
}
.who {
  grid-area: 2 / 1;
  max-width: 320px;
  text-wrap: balance;
}
.who h1 {
  font-size: 20px;
  font-weight: 600;
  line-height: 1.3;
}
.who p {
  margin-top: 10px;
}
.act {
  grid-area: 2 / 2;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 14px;
  justify-self: end;
  color: var(--white);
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
.hero :focus-visible {
  outline-color: var(--white);
}

/* ── The sentence ── */
.fields {
  padding-block: clamp(96px, 12vw, 184px) clamp(88px, 10vw, 152px);
}
.sentence {
  max-width: 22em;
  font-size: clamp(30px, 4.5vw, 72px);
  font-weight: 500;
  line-height: 1.26;
  letter-spacing: -0.028em;
}
.nowrap {
  white-space: nowrap;
}
.word {
  margin: 0 0 0 -0.07em; /* the box of the chosen word reaches past its letters; they stay in line */
  padding: 0 0.07em 0.02em;
  border: 0;
  background: linear-gradient(var(--green), var(--green)) 50% 100% / calc(100% - 0.14em) 0.06em no-repeat;
  color: inherit;
  font: inherit;
  letter-spacing: inherit;
  cursor: pointer;
  transition: background-size 0.28s cubic-bezier(0.3, 0, 0.1, 1), color 0.28s ease;
}
.word:hover {
  background-size: calc(100% - 0.14em) 0.14em;
}
.word[aria-pressed='true'] {
  background-size: 100% 100%;
  color: var(--white);
}
.covers {
  margin-top: clamp(32px, 4vw, 56px);
  min-height: 3em;
  font-size: clamp(20px, 1.9vw, 28px);
  line-height: 1.4;
}
.covers-in {
  display: inline-block;
  animation: p6-swap 0.35s ease;
}
@keyframes p6-swap {
  from {
    opacity: 0;
  }
}

/* ── Rules: one picture each ── */
.rules {
  padding-bottom: clamp(96px, 11vw, 168px);
}
.rules-list {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 24px;
  margin-top: clamp(36px, 4vw, 60px);
}
.tile {
  aspect-ratio: 3 / 4;
  background: var(--black);
}
.tile img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
/* The whole portrait is taller than the tile: keep the head, with a little air above it. */
.tile img.face {
  box-sizing: border-box;
  padding-top: 5%;
  object-position: top;
}
.rule-title {
  margin-top: 26px;
  font-size: clamp(24px, 2.15vw, 36px);
  line-height: 1.1;
}
.rule p {
  max-width: 19em;
  margin-top: 10px;
  color: var(--grey);
  text-wrap: pretty;
}

/* ── Urgent: the żabot, unfolding ── */
.urgent {
  position: relative;
  padding-block: clamp(68px, 6.2vw, 104px);
  overflow: hidden;
  background: var(--green);
  color: var(--white);
}
.folds {
  position: absolute;
  inset: 0 0 0 auto;
  width: 52%;
  height: 100%;
  transform: scaleX(0.3);
  transform-origin: 100% 0;
  transition: transform 1.3s cubic-bezier(0.2, 0.7, 0.1, 1);
}
.is-open .folds {
  transform: none;
}
.urgent > :not(.folds) {
  position: relative;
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

/* ── Contact: the two sides again ── */
.contact {
  display: grid;
  grid-template-columns: 1fr 1fr;
}
.contact-info {
  display: flex;
  flex-direction: column;
  padding: clamp(80px, 8vw, 128px) 48px 72px var(--m);
  background: var(--black);
  color: var(--white);
}
.contact-info address {
  display: grid;
  gap: 26px;
  margin-top: clamp(36px, 4vw, 60px);
}
.contact-info a {
  text-decoration-thickness: 1px;
  text-underline-offset: 6px;
}
.contact-info .big {
  font-size: clamp(19px, 1.7vw, 26px);
  font-weight: 600;
  overflow-wrap: anywhere;
}
.contact-info :focus-visible {
  outline-color: var(--white);
}
.note {
  max-width: 28em;
  margin-top: auto;
  padding-top: 56px;
  color: #b3b3b3;
  font-size: 15px;
}
.contact-form {
  --cf-ink: var(--black);
  --cf-on-ink: var(--white);
  --cf-muted: var(--grey);
  --cf-line: #767676;
  --cf-field: var(--white);
  --cf-accent: var(--green);
  --cf-accent-ink: var(--white);
  --cf-accent-hover: var(--green-dark);
  --cf-focus: var(--green);
  padding: clamp(80px, 8vw, 128px) var(--m) 96px 56px;
}
.contact-form :deep(.cf-title) {
  font-weight: 600;
  font-stretch: 116%;
  letter-spacing: -0.03em;
}

/* ── Up to 1180 px: white above, black below, the figure between them ── */
@media (max-width: 1180px) {
  .hero {
    --figure: clamp(270px, 84vw, 660px);
    grid-template: none / 1fr 1fr;
    height: auto;
    padding: 0;
  }
  .say {
    font-size: min((100vw - 2 * var(--m)) * 0.115, 104px); /* the longest line fills the width */
  }
  .say span {
    grid-column: 1 / -1;
    padding-inline: var(--m);
  }
  .say br:first-of-type {
    display: none;
  }
  .say .say-a {
    grid-row: 1;
    padding-top: 136px;
    background: var(--white);
  }
  .say .say-b {
    grid-row: 3;
    padding-top: 28px;
    background: var(--black);
    box-shadow: 0 2px var(--black); /* no hairline between the black rows */
  }
  .stage {
    position: relative;
    inset: auto;
    grid-area: 2 / 1 / 3 / -1;
    height: calc(var(--figure) * 1.04);
    overflow: hidden;
  }
  .portrait {
    top: 14px;
  }
  .who,
  .act {
    grid-row: 4;
    align-self: stretch;
    justify-self: stretch;
    max-width: none;
    padding: 36px var(--m) 64px;
    background: var(--black);
    color: var(--white);
  }
  .act {
    grid-column: 1;
    box-shadow: 0 2px var(--black);
  }
  .who {
    grid-column: 2;
    padding-left: 0;
  }
  .rules-list {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    row-gap: 56px;
  }
  .contact {
    grid-template-columns: minmax(0, 1fr);
  }
  .contact-info {
    padding-right: var(--m);
  }
  .contact-form {
    padding-left: var(--m);
  }
}

/* ── Phones: white above, black below, the figure between ── */
@media (max-width: 767.98px) {
  .p6 {
    --m: 20px;
    font-size: 17px;
  }
  .say .say-a {
    padding-top: 124px;
  }
  .who,
  .act {
    grid-column: 1 / -1;
    padding: 24px var(--m) 0;
  }
  .act {
    align-items: stretch;
    text-align: center;
  }
  .act .tel {
    justify-content: center;
  }
  .who {
    grid-row: 5;
    padding-bottom: 52px;
  }
  .rules-list {
    gap: 40px 14px;
  }
  .rule-title {
    margin-top: 18px;
    font-size: clamp(18px, 5vw, 30px);
  }
  .rule p {
    font-size: 16px;
    line-height: 1.45;
  }
  .folds {
    width: 100%;
    opacity: 0.75;
  }
  .urgent-tel {
    font-size: min(10.6vw, 64px); /* the number fills the line */
  }
  .contact-form {
    padding-bottom: 96px; /* room for the up button below the form */
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero::before,
  .covers-in {
    animation: none;
  }
  .folds,
  .word {
    transition: none;
  }
  .folds {
    transform: none;
  }
}
</style>
