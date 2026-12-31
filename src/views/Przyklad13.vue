<!--
  Przykład 13 · Fortuna

  "Fortuna kołem się toczy." The page is made the way money is: he is engraved in lines like a
  portrait on a banknote, in front of a guilloché wheel, and his phone number is the serial number.
  Then the wheel of fortune turns with the scroll. On medieval wheels four figures said "I shall
  reign, I reign, I reigned, I have no kingdom"; here it is money: będzie, jest, było, nie ma, and
  będzie again. The waves below it calm down to blank paper: "Pieniądze lubią ciszę."

  One typeface, Bona Nova: a revival of "Bona" by Andrzej Heidrich, who drew Polish banknotes for
  forty years; its italic is his own handwriting-like letter. The page imitates no real banknote.

  Colours, 60 / 30 / 10: pale lilac paper, aubergine ink, gold.
  One markup for all widths; only the header differs (phone or desktop).
-->
<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue';
import '../assets/h13/fonts/fonts.css';
import ContactForm from '../components/contact/ContactForm.vue';
import CalmWaves from '../components/engraving/CalmWaves.vue';
import EngravedPortrait from '../components/engraving/EngravedPortrait.vue';
import GuillocheWheel from '../components/engraving/GuillocheWheel.vue';
import { SiteNavDesktop, SiteNavMobile } from '../components/nav';
import { ADDRESS, CTA, EMAIL, PHONE } from '../components/nav/content';
import { useBodyBackground } from '../composables/useBodyBackground';
import { useIsMobile } from '../composables/useIsMobile';

const isMobile = useIsMobile();
useBodyBackground(isMobile, { desktop: '#EAE4EC', mobile: '#EAE4EC' });
// Sections the menu links to: ids of <section>s on this page (see components/nav/content.js).
const NAV_SECTIONS = ['majatek', 'kancelaria', 'kontakt'];

const INK = '#2A1233';
const GOLD = '#B5761B'; // on paper
const FOIL = '#E2A63F'; // on ink, and as a flat colour

// The four stops of the wheel; after the last one it comes round to the first.
const STOPS = [
  { word: 'Będzie.', text: 'Sprawdzam umowę, zanim Państwo ją podpiszą.' },
  { word: 'Jest.', text: 'Pomagam zabezpieczyć majątek: testament, darowizna, umowa małżeńska.' },
  { word: 'Było.', text: 'Dochodzę zapłaty, zachowku i\u00a0podziału majątku.' },
  { word: 'Nie\u00a0ma.', text: 'Sprawdzam dług, nakaz i\u00a0egzekucję. Komornik nie może zająć wszystkiego.' },
];

const page = ref(null);
const story = ref(null);
const HOLD = 0.4; // the part of each stop in which the wheel stands still, so that it can be read
let frame = 0;

function follow() {
  frame = 0;
  if (!page.value) return;
  page.value.style.setProperty('--roll', `${(window.scrollY / 14).toFixed(2)}deg`);
  const { top, height } = story.value.getBoundingClientRect();
  const way = Math.min(1, Math.max(0, -top / (height - window.innerHeight))) * (STOPS.length + HOLD);
  const stop = Math.min(STOPS.length, Math.floor(way));
  const t = Math.min(1, Math.max(0, (way - stop - HOLD) / (1 - HOLD)));
  story.value.style.setProperty('--turn', `${(-90 * (stop + t * t * (3 - 2 * t))).toFixed(2)}deg`);
}
function onScroll() {
  frame ||= requestAnimationFrame(follow);
}
onMounted(() => {
  follow();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
});
onBeforeUnmount(() => {
  cancelAnimationFrame(frame);
  window.removeEventListener('scroll', onScroll);
  window.removeEventListener('resize', onScroll);
});
</script>

<template>
  <div ref="page" class="p13">
    <div class="top">
      <SiteNavMobile v-if="isMobile" theme="p13" :sections="NAV_SECTIONS" />
      <SiteNavDesktop v-else theme="p13" :sections="NAV_SECTIONS" />
    </div>

    <main>
      <section class="hero">
        <div class="note">
          <div class="note-ground">
            <div class="note-wheel"><GuillocheWheel :color="GOLD" :line="0.9" :spokes="12" :twists="2" :turn="15" :swell="0.042" /></div>
          </div>
          <EngravedPortrait class="note-portrait" :ink="INK" :foil="FOIL" label="Adwokat Jakub Pyszyński w todze, portret z linii jak na banknocie, na tle koła fortuny" />
        </div>
        <div class="words">
          <p class="slogan" data-text="Fortuna kołem się&nbsp;toczy.">Fortuna kołem się&nbsp;toczy.</p>
          <div class="lead">
            <p class="advice">Dobrze mieć przy sobie adwokata.</p>
            <h1>Kancelaria Adwokacka Piaseczno</h1>
            <p>Pomagam osobom prywatnym i&nbsp;małym firmom. W&nbsp;kancelarii lub online.</p>
          </div>
          <div class="act">
            <a class="btn" :href="CTA.href">{{ CTA.label }}</a>
            <a class="serial" :href="PHONE.href" :aria-label="`Telefon ${PHONE.label}`"><span>JP&nbsp;786433302</span><small>numer seryjny, zarazem telefon</small></a>
          </div>
        </div>
      </section>

      <section id="majatek" ref="story" class="story" aria-label="Majątek">
        <div class="stage">
          <div class="wheel">
            <GuillocheWheel class="wheel-lines" :color="FOIL" :spokes="4" :turn="45" :swell="0.036" :twists="4" :wait="2600" />
            <div v-for="({ word, text }, i) in STOPS" :key="word" class="stop" :style="{ '--at': `${i * 90}deg` }">
              <h2>{{ word }}</h2>
              <p>{{ text }}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="kancelaria" class="quiet" aria-labelledby="p13-quiet">
        <CalmWaves class="quiet-waves" :color="INK" />
        <div class="quiet-in">
          <div class="quiet-text">
            <h2 id="p13-quiet" class="h2">Pieniądze lubią&nbsp;ciszę.</h2>
            <p class="large">Obowiązuje mnie tajemnica adwokacka, także po zakończeniu sprawy.</p>
            <p>Zajmuję się prawem karnym, cywilnym, spadkowym i&nbsp;rodzinnym oraz sprawami dotyczącymi nieruchomości. Cenę znają Państwo, zanim zacznę.</p>
          </div>
          <img class="quiet-photo" src="../assets/team/jakub-smooth.webp" width="1110" height="1898" alt="Adwokat Jakub Pyszyński w todze z zielonym żabotem" loading="lazy" />
        </div>
      </section>

      <section class="urgent" aria-labelledby="p13-urgent">
        <h2 id="p13-urgent">Na czarną godzinę.</h2>
        <div>
          <p>Po zatrzymaniu lub tuż przed terminem proszę od razu dzwonić.</p>
          <p class="number"><a :href="PHONE.href">{{ PHONE.label }}</a></p>
        </div>
      </section>

      <section id="kontakt" class="contact" aria-labelledby="p13-contact">
        <div class="contact-info">
          <h2 id="p13-contact" class="h2">Następny obrót należy do&nbsp;Państwa.</h2>
          <p class="promise">Odpowiadam w&nbsp;ciągu dwóch dni roboczych.</p>
          <address>
            <p><a class="big" :href="PHONE.href">{{ PHONE.label }}</a></p>
            <p><a class="big" :href="EMAIL.href">kancelaria.jakubpyszynski<wbr />@gmail.com</a></p>
            <p>ul.&nbsp;Kościuszki&nbsp;33, lokal&nbsp;117<br />05-500 Piaseczno<br /><a :href="ADDRESS.href" target="_blank" rel="noopener">Pokaż na mapie</a></p>
            <p>pon.–pt. 9:00–17:00</p>
          </address>
          <p class="fine">Nigdy nie proszę o&nbsp;kod przez telefon i&nbsp;nie wysyłam dokumentów w&nbsp;załącznikach.</p>
        </div>
        <div class="contact-form"><ContactForm /></div>
      </section>
    </main>
  </div>
</template>

<style scoped>
.p13 {
  --paper: #eae4ec; /* pale lilac */
  --ink: #2a1233; /* aubergine */
  --gold: #e2a63f;
  --quiet: #5d4866; /* ink on paper, for secondary text */
  --m: 72px; /* side margin, the same as in the header */
  position: relative;
  overflow-x: clip;
  background: var(--paper);
  color: var(--ink);
  font-family: 'Bona Nova', Georgia, 'Times New Roman', serif;
  font-size: 20px;
  font-variant-numeric: lining-nums;
  line-height: 1.5;
}
.p13 *,
.p13 *::before {
  box-sizing: border-box;
}
/* resets without weight, so that any class below outranks them */
:where(.p13 :is(h1, h2, p, address)) {
  margin: 0;
  font-style: normal;
  font-weight: 400;
}
:where(.p13 a) {
  color: inherit;
}
.p13 :focus-visible {
  outline: 3px solid var(--ink);
  outline-offset: 4px;
}
.top {
  position: absolute;
  inset: 0 0 auto;
  z-index: 3;
}
.h2 {
  font-size: clamp(54px, 7.4vw, 128px);
  line-height: 0.98;
  letter-spacing: -0.035em;
  text-wrap: balance;
}

/* ── Opening: the note ── */
.hero {
  --face: max(min(39vw, 62svh, 640px), 326px); /* width of the portrait */
  position: relative;
  display: grid;
  align-items: end;
  height: min(100svh, 1040px, 12svh + 66vw); /* he reaches the lower edge */
  min-height: 660px;
  overflow: hidden;
}
.note,
.note-ground {
  position: absolute;
  inset: 0;
}
.note-ground {
  mask-image: linear-gradient(transparent 110px, #000 250px); /* the header stands on clean paper */
}
.note-wheel {
  position: absolute;
  top: calc(max(104px, 12svh) + var(--face) * 0.72);
  left: 73.5%;
  width: min(var(--face) * 2.02, (73.5vw - 530px) * 2.2); /* the rim keeps clear of the small text */
  translate: -50% -50%;
  rotate: var(--roll, 0deg);
}
.note-wheel > * {
  opacity: 0;
}
.note-wheel > .guilloche--drawn {
  opacity: 1;
  animation: p13-roll 2.4s cubic-bezier(0.16, 0.7, 0.2, 1) both;
}
@keyframes p13-roll {
  from {
    opacity: 0;
    rotate: -80deg;
  }
}
.note-portrait {
  --engraved-paper: var(--paper);
  position: absolute;
  top: max(104px, 12svh);
  bottom: 0;
  left: 73.5%;
  width: var(--face);
  aspect-ratio: auto;
  translate: -49.4% 0;
}
.words {
  position: relative;
  padding: 0 var(--m) clamp(36px, 6svh, 64px);
}
.slogan {
  position: relative;
  z-index: 0;
  width: min-content;
  font-size: min(10.6vw, max(84px, (100svh - 430px) * 0.387), 196px); /* leaves room for the header */
  line-height: 0.86;
  letter-spacing: -0.04em;
}
.slogan::before {
  /* the lines of the wheel stop short of the letters */
  content: attr(data-text);
  position: absolute;
  inset: 0;
  z-index: -1;
  color: var(--paper);
  -webkit-text-stroke: 0.24em var(--paper);
  stroke-linejoin: round;
}
.lead {
  max-width: 25em;
  margin-top: clamp(28px, 5svh, 56px);
}
.advice {
  font-size: clamp(24px, 2vw, 32px);
  font-style: italic;
  line-height: 1.25;
}
.lead h1 {
  margin-top: 14px;
  font-size: 20px;
  font-weight: 700;
}
.act {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px 32px;
  margin-top: 26px;
}
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 60px;
  padding: 0 32px;
  background: var(--ink);
  color: var(--paper);
  font-weight: 700;
  text-decoration: none;
  transition: background-color 0.2s ease, color 0.2s ease;
}
.btn:hover {
  background: var(--gold);
  color: var(--ink);
}
.serial {
  display: grid;
  min-height: 44px;
  text-decoration: none;
  /* keeps the lines of the wheel off the letters */
  text-shadow: 0 0 5px var(--paper), 0 0 5px var(--paper), 0 0 5px var(--paper), 0 0 5px var(--paper), 0 0 5px var(--paper), 0 0 5px var(--paper);
}
.serial span {
  font-size: 25px;
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: 0.09em;
  font-variant-numeric: lining-nums tabular-nums;
}
.serial small {
  color: var(--quiet);
  font-size: 16px;
}
.serial:hover span {
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 6px;
}

/* ── The wheel turns ── */
.story {
  --r: max(62vw, 92svh); /* its radius; the hub lies below the screen */
  position: relative;
  margin-top: -1px; /* over the seam, which may lie between two pixels */
  height: 440svh;
  background: var(--ink);
  color: var(--paper);
}
.stage {
  position: sticky;
  top: 0;
  height: 100svh;
  overflow: hidden;
}
.wheel {
  position: absolute;
  top: 11svh;
  left: calc(50% - var(--r));
  width: calc(var(--r) * 2);
  height: calc(var(--r) * 2);
  rotate: var(--turn, 0deg);
  will-change: rotate;
}
.wheel-lines {
  position: absolute;
  inset: 0;
}
.stop {
  position: absolute;
  top: 0;
  left: 50%;
  width: calc(var(--r) * 1.05);
  height: 50%;
  padding-top: calc(var(--r) * 0.2);
  text-align: center;
  transform: translateX(-50%) rotate(var(--at));
  transform-origin: 50% 100%;
}
.stop h2 {
  font-size: min(17vw, 34svh);
  font-style: italic;
  line-height: 1;
  letter-spacing: -0.04em;
}
.stop p {
  max-width: 21em;
  margin: clamp(18px, 3.4svh, 36px) auto 0;
  font-size: clamp(22px, 14px + 1.2vw, 34px);
  line-height: 1.35;
  text-wrap: balance;
}

/* ── Silence ── */
.quiet {
  position: relative;
  background: var(--paper);
}
.quiet-waves {
  position: relative;
  top: -2px; /* over the seam, which may lie between two pixels */
  height: clamp(260px, 34vw, 560px);
}
.quiet-in {
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  align-items: end;
  column-gap: 48px;
  margin-top: -13vw; /* he stands before the last waves */
  padding: 0 var(--m);
}
.quiet-text {
  align-self: center;
  padding: calc(13vw + 24px) 0 clamp(72px, 8vw, 140px);
}
.quiet-text p {
  max-width: 30em;
}
.quiet-text .large {
  max-width: 20em;
  margin: clamp(28px, 3vw, 52px) 0 22px;
  font-size: clamp(24px, 2.2vw, 36px);
  line-height: 1.3;
}
.quiet-photo {
  position: relative;
  justify-self: end;
  width: min(100%, 520px);
  height: auto;
  aspect-ratio: 1110 / 1480;
  object-fit: cover;
  object-position: 50% 0;
}

/* ── For a rainy day ── */
.urgent {
  margin-top: -1px;
  will-change: transform; /* a layer of its own: where it ends between two pixels, no line shows */
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  align-items: end;
  gap: 32px 48px;
  padding: clamp(64px, 7.4vw, 128px) var(--m);
  background: var(--gold);
}
.urgent h2 {
  font-size: clamp(56px, 9vw, 168px);
  line-height: 0.9;
  letter-spacing: -0.04em;
}
.urgent p {
  max-width: 20em;
  font-size: clamp(20px, 1.7vw, 27px);
  line-height: 1.35;
}
.urgent .number {
  margin-top: 16px;
  font-size: clamp(34px, 3.5vw, 60px);
  font-weight: 700;
  letter-spacing: -0.02em;
  white-space: nowrap;
}
.number a,
.contact a {
  text-decoration-thickness: 1px;
  text-underline-offset: 7px;
}
.number a:hover {
  text-decoration-thickness: 3px;
}

/* ── Contact ── */
.contact {
  display: grid;
  grid-template-columns: minmax(0, 6fr) minmax(0, 6fr);
  column-gap: 96px;
  padding: clamp(88px, 9vw, 150px) var(--m) 96px;
}
.promise {
  margin-top: 28px;
  font-size: clamp(22px, 1.8vw, 28px);
}
.contact address {
  display: grid;
  gap: 20px;
  margin-top: 44px;
}
.contact .big {
  font-size: clamp(21px, 1.8vw, 27px);
  font-weight: 700;
  overflow-wrap: anywhere;
}
.fine {
  max-width: 28em;
  margin-top: 40px;
  color: var(--quiet);
  font-size: 18px;
}
.contact-form {
  --cf-ink: var(--ink);
  --cf-on-ink: var(--paper);
  --cf-muted: var(--quiet);
  --cf-line: #84708c;
  --cf-field: #f7f4f8;
  --cf-accent: var(--ink);
  --cf-accent-ink: var(--paper);
  --cf-accent-hover: #44214f;
  --cf-focus: var(--ink);
}
.contact-form :deep(.cf) {
  font-size: 19px;
}
.contact-form :deep(.cf-title) {
  font-size: 36px;
  font-weight: 400;
  letter-spacing: -0.02em;
}
.contact-form :deep(:is(.cf-label, .cf-hint)) {
  font-size: 17px;
}

/* ── Up to 1300 px: a narrower text, for the wheel ── */
@media (max-width: 1300px) {
  .note-wheel {
    width: min(var(--face) * 2.02, (73.5vw - 425px) * 2.05);
  }
  .lead {
    max-width: 18em;
  }
  .act {
    column-gap: 20px;
  }
}
@media (max-width: 1100px) {
  .contact {
    grid-template-columns: minmax(0, 1fr);
    row-gap: 80px;
  }
}

/* ── Upright screens and phones: text, then the note ── */
@media (max-width: 1100px) and (max-aspect-ratio: 1/1), (max-width: 767.98px) {
  .hero {
    --face: min(66vw, 560px);
    display: flex;
    flex-direction: column-reverse;
    align-items: stretch;
    height: auto;
    min-height: 0;
    padding-top: 148px;
  }
  .note {
    position: relative;
    inset: auto;
    height: calc(var(--face) * 1.34);
    margin-top: 64px;
  }
  .note-wheel {
    top: calc(120px + var(--face) * 0.72);
    left: 50%;
    width: calc(var(--face) * 1.84);
  }
  .note-portrait {
    top: 0;
    left: 50%;
  }
  .note-ground {
    inset: -120px 0 0;
    mask-image: linear-gradient(transparent, #000 200px);
  }
  .words {
    padding-bottom: 0;
  }
  .slogan {
    font-size: 15.4vw;
  }
  .lead {
    max-width: 25em;
  }
}

/* ── Phones ── */
@media (max-width: 767.98px) {
  .p13 {
    --m: 20px;
    font-size: 19px;
  }
  .hero {
    --face: 82vw;
    padding-top: 136px;
  }
  .slogan {
    font-size: 20.4vw;
  }
  .lead {
    margin-top: 28px;
  }
  .btn {
    width: 100%;
  }
  .story {
    --r: max(150vw, 82svh);
  }
  .wheel {
    top: 13svh;
  }
  .stop {
    width: 100vw;
    padding: calc(var(--r) * 0.2) var(--m) 0;
  }
  .stop h2 {
    font-size: 30vw;
  }
  .stop p {
    max-width: 15em;
  }
  .quiet-in,
  .urgent {
    grid-template-columns: minmax(0, 1fr);
  }
  .quiet-in {
    margin-top: 0;
  }
  .quiet-text {
    padding-block: 24px 40px;
  }
  .quiet-photo {
    justify-self: center;
    width: 84vw;
  }
}

/* ── Without motion: the four stops one under another ── */
@media (prefers-reduced-motion: reduce) {
  .note-wheel {
    rotate: none;
  }
  .note-wheel > .guilloche--drawn {
    animation: none;
  }
  .story {
    height: auto;
  }
  .stage {
    position: relative;
    height: auto;
    padding: clamp(64px, 8vw, 128px) var(--m) 96px;
  }
  .wheel {
    position: static;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 440px), 1fr));
    gap: 64px 48px;
    width: auto;
    height: auto;
    rotate: none;
  }
  .wheel-lines {
    position: static;
    grid-column: 1 / -1;
    justify-self: center;
    width: min(76vw, 460px);
  }
  .stop {
    position: static;
    width: auto;
    height: auto;
    padding: 0;
    transform: none;
  }
  .stop h2 {
    font-size: clamp(80px, 11vw, 160px);
  }
  .btn {
    transition: none;
  }
}
</style>
