<!--
  Przykład 9 · Słowo

  "Dałem słowo." A lawyer works with words, and the page follows them. The slogan gathers from loose
  letters; he stands where a form asks for a legible signature. Then the oath he took, word for word
  as the law has it, marked by hand: next to it what it means for a client. "Słowa ulatują. Pismo
  zostaje.": the letters fly off, the sheet of paper stays. After an arrest one word is enough,
  "Adwokat.", and at the end the word goes to the visitor.

  One typeface, Literata: hair-thin in large sizes, sturdy in small ones, its italic for the notes.
  The pen marks and the painted edge are drawn by code (components/ink).

  Colours, 60 / 30 / 10: white paper, ink, the blue of a pen.
  One markup for all widths; only the header differs (phone or desktop).
-->
<script setup>
import { onBeforeUnmount, onMounted, reactive, ref } from 'vue';
import '../assets/h9/fonts/fonts.css';
import { BLOG_SITES } from '../components/blog/sites';
import ContactForm from '../components/contact/ContactForm.vue';
import BrushEdge from '../components/ink/BrushEdge.vue';
import InkDrawing from '../components/ink/InkDrawing.vue';
import LooseLetters from '../components/ink/LooseLetters.vue';
import PenMarks from '../components/ink/PenMarks.vue';
import { SiteNavDesktop, SiteNavMobile } from '../components/nav';
import { ADDRESS, CTA, EMAIL, PHONE } from '../components/nav/content';
import { useBodyBackground } from '../composables/useBodyBackground';
import { useInView } from '../composables/useInView';
import { useIsMobile } from '../composables/useIsMobile';

const isMobile = useIsMobile();
useBodyBackground(isMobile, { desktop: '#F6F7F6', mobile: '#F6F7F6' });
// The menu lists the sections of this page named in components/blog/sites.js, and the blog.
// "Kancelaria" is the sheet of paper, because the section round it opens with an empty line of
// flying letters.
const SITE = BLOG_SITES.p9;

// The oath of art. 5 of Prawo o adwokaturze, word for word (text of 19 October 2026), cut into
// clauses: [before, marked, after]. The notes say what the marked words mean for a client.
const OATH = [
  { words: ['„Ślubuję uroczyście w\u00a0swej pracy adwokata'] },
  { words: ['przyczyniać się ze wszystkich sił do ochrony ', 'praw i\u00a0wolności obywatelskich'], kind: 'loop', note: 'Także po zatrzymaniu.' },
  { words: ['oraz umacniania porządku prawnego Rzeczypospolitej Polskiej,'] },
  { words: ['obowiązki swe wypełniać ', 'gorliwie, sumiennie', ' i\u00a0zgodnie z\u00a0przepisami prawa,'], kind: 'lines', note: 'Czytam każdą stronę.' },
  { words: ['zachować ', 'tajemnicę zawodową,'], kind: 'loop', note: 'Bez terminu ważności.' },
  { words: ['a\u00a0w\u00a0postępowaniu swoim kierować się zasadami godności, ', 'uczciwości', ', słuszności i\u00a0sprawiedliwości społecznej.”'], kind: 'wave', note: 'Cenę znają Państwo z\u00a0góry.' },
];

const clauses = ref([]);
const words = ref([]);
const notes = ref([]);
const read = reactive(OATH.map(() => false)); // clauses the eye has come to
const marks = ref([]);
const flight = ref(null);
const caret = ref(null);
const asked = useInView(caret, '-25%');
let observer = null;
let frame = 0;

function follow() {
  frame = 0;
  if (!flight.value) return;
  // while the line stands in the middle of the screen, its letters leave one by one
  const { top, height } = flight.value.getBoundingClientRect();
  const away = -top / Math.max(1, height - window.innerHeight);
  flight.value.style.setProperty('--away', Math.min(1, Math.max(0, away)).toFixed(3));
}
function onScroll() {
  frame ||= requestAnimationFrame(follow);
}

onMounted(() => {
  const marked = OATH.map((clause, i) => ({ ...clause, i })).filter((clause) => clause.note);
  marks.value = marked.map(({ kind, i }, n) => reactive({ word: words.value[n], note: notes.value[n], kind, on: false, i }));
  observer = new IntersectionObserver(
    (entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        const i = Number(target.dataset.i);
        read[i] = true;
        const mark = marks.value.find((m) => m.i === i);
        if (mark) mark.on = true;
        observer.unobserve(target);
      }
    },
    { rootMargin: '0px 0px -32% 0px', threshold: 0.6 },
  );
  for (const clause of clauses.value) observer.observe(clause);
  follow();
  window.addEventListener('scroll', onScroll, { passive: true });
});
onBeforeUnmount(() => {
  observer?.disconnect();
  cancelAnimationFrame(frame);
  window.removeEventListener('scroll', onScroll);
});
</script>

<template>
  <div class="p9">
    <div class="top">
      <SiteNavMobile v-if="isMobile" theme="p9" :sections="SITE.sections" :blog="SITE.blog" />
      <SiteNavDesktop v-else theme="p9" :sections="SITE.sections" :blog="SITE.blog" />
    </div>

    <main>
      <section class="hero">
        <div class="say">
          <LooseLetters class="slogan" :text="'Dałem\nsłowo.'" gather />
          <div class="lead">
            <h1>Kancelaria Adwokacka Piaseczno</h1>
            <p>Pomagam osobom prywatnym i&nbsp;małym firmom. W&nbsp;kancelarii lub online.</p>
          </div>
          <div class="act">
            <a class="btn" :href="CTA.href">{{ CTA.label }}</a>
            <a class="tel" :href="PHONE.href">{{ PHONE.label }}</a>
          </div>
        </div>
        <div class="signature">
          <img src="../assets/team/jakub-smooth.webp" width="1110" height="1898" alt="Adwokat Jakub Pyszyński w todze z zielonym żabotem" fetchpriority="high" />
          <InkDrawing class="here" name="cross" :delay="1.5" />
          <span class="dots"></span>
          <p>czytelny podpis</p>
        </div>
      </section>

      <section id="slubowanie" class="oath" aria-labelledby="p9-oath">
        <h2 id="p9-oath" class="h2">Dotrzymuję go co&nbsp;do&nbsp;słowa.</h2>
        <div class="clauses">
          <div v-for="({ words: [before, marked, after], kind, note }, i) in OATH" :key="i" ref="clauses" class="clause" :class="{ 'clause--read': read[i] }" :data-i="i">
            <p class="law">{{ before }}<span v-if="marked" ref="words" class="marked" :class="`marked--${kind}`">{{ marked }}</span>{{ after }}</p>
            <p v-if="note" ref="notes" class="note">{{ note }}</p>
          </div>
          <PenMarks v-if="marks.length" :marks="marks" />
        </div>
        <p class="source">Ślubowanie adwokackie, art.&nbsp;5 Prawa o&nbsp;adwokaturze.</p>
      </section>

      <section class="firm" aria-label="Kancelaria">
        <BrushEdge class="firm-edge" />
        <div class="firm-in">
          <div ref="flight" class="flight"><LooseLetters class="flying" :text="'Słowa\nulatują.'" :seed="8" /></div>
          <div id="kancelaria" class="sheet">
            <p class="stays">Pismo zostaje.</p>
            <p class="fields">Zajmuję się prawem karnym, cywilnym, spadkowym i&nbsp;rodzinnym oraz sprawami dotyczącymi nieruchomości.</p>
            <p class="terms">Zakres i&nbsp;cenę dostają Państwo na&nbsp;piśmie, zanim zacznę.</p>
            <div class="sign">
              <span class="dots"></span>
              <p>Jakub Pyszyński, adwokat</p>
              <InkDrawing class="nib" name="pen" />
            </div>
          </div>
        </div>
      </section>

      <section class="urgent" aria-labelledby="p9-urgent">
        <h2 id="p9-urgent">Po zatrzymaniu wystarczy jedno&nbsp;słowo.</h2>
        <p class="one">„Adwokat.”</p>
        <div class="urgent-foot">
          <p>Na żądanie zatrzymanego trzeba niezwłocznie umożliwić mu kontakt z&nbsp;adwokatem (art.&nbsp;245 §&nbsp;1&nbsp;k.p.k.).</p>
          <p class="number"><a :href="PHONE.href">{{ PHONE.label }}</a></p>
        </div>
      </section>

      <section id="kontakt" class="contact" aria-labelledby="p9-contact">
        <div class="contact-info">
          <h2 id="p9-contact" class="h2">Teraz Państwa słowo<span ref="caret" class="caret" :class="{ 'caret--on': asked }" aria-hidden="true"></span></h2>
          <p class="promise">Odpowiadam w&nbsp;ciągu dwóch dni roboczych.</p>
          <address>
            <p><a class="big" :href="PHONE.href">{{ PHONE.label }}</a></p>
            <p><a class="big" :href="EMAIL.href">kancelaria.jakubpyszynski<wbr />@gmail.com</a></p>
            <p>ul.&nbsp;Kościuszki&nbsp;33, lokal&nbsp;117<br />05-500 Piaseczno<br /><a :href="ADDRESS.href" target="_blank" rel="noopener">Pokaż na mapie</a></p>
            <p>pon.–pt. 9:00–17:00</p>
          </address>
          <div class="fine">
            <InkDrawing class="envelope" name="envelope" />
            <p>Nigdy nie proszę o&nbsp;kod przez telefon i&nbsp;nie wysyłam dokumentów w&nbsp;załącznikach.</p>
          </div>
        </div>
        <div class="contact-form"><ContactForm /></div>
      </section>
    </main>
  </div>
</template>

<style scoped>
.p9 {
  --paper: #f6f7f6;
  --ink: #14163a;
  --pen: #2b3fd0;
  --quiet: #555770; /* ink on paper, for secondary text */
  --m: 72px; /* side margin, the same as in the header */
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
.p9 *,
.p9 *::before {
  box-sizing: border-box;
}
/* resets without weight, so that any class below outranks them */
:where(.p9 :is(h1, h2, p, address)) {
  margin: 0;
  font-style: normal;
  font-weight: 400;
}
:where(.p9 a) {
  color: inherit;
}
.p9 ::selection {
  background: var(--pen);
  color: #fff;
}
.p9 :focus-visible {
  outline: 3px solid var(--pen);
  outline-offset: 4px;
}
.top {
  position: absolute;
  inset: 0 0 auto;
  z-index: 3;
}
.h2 {
  font: 230 clamp(48px, 6.9vw, 120px) / 1 var(--large);
  letter-spacing: -0.035em;
  text-wrap: balance;
}
.dots {
  /* the dotted line of a form */
  display: block;
  height: 4px;
  background: radial-gradient(circle, currentColor 1.7px, transparent 2.1px) 0 0 / 10px 4px round;
}

/* ── Opening: he stands where the signature goes ── */
.hero {
  position: relative;
  display: grid;
  grid-template: minmax(0, 1fr) / minmax(0, 1fr) min(41vw, 70svh);
  column-gap: 3vw;
  align-items: end;
  height: min(100svh, 1080px);
  min-height: 640px;
  padding: 0 var(--m) clamp(28px, 4.4svh, 48px);
}
.slogan {
  position: relative;
  margin-left: -0.05em;
  font: 210 min(17.4vw, (100svh - 372px) * 0.5, 330px) / 0.86 var(--large);
  letter-spacing: -0.045em;
}
.lead {
  max-width: 25em;
  margin-top: clamp(24px, 4.6svh, 52px);
}
.lead h1 {
  margin-bottom: 2px;
  font-size: 18px;
  font-weight: 600;
}
.act {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 28px;
  margin-top: 26px;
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
  transition: background-color 0.2s ease;
}
.btn:hover {
  background: var(--ink);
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
.signature {
  position: relative;
  z-index: 1; /* letters on their way pass behind him */
  align-self: stretch;
  display: grid;
  grid-template-rows: minmax(0, 1fr) auto auto;
  padding-top: max(132px, 15svh);
}
.signature img {
  justify-self: center;
  width: auto;
  height: 100%;
  aspect-ratio: 1110 / 1560;
  max-width: 100%;
  object-fit: cover;
  object-position: 50% 0;
}
.signature p {
  margin-top: 6px;
  color: var(--quiet);
  font-size: 16px;
  text-align: center;
}
.here {
  position: absolute;
  bottom: 36px;
  left: 0;
  width: clamp(40px, 4.4vw, 72px);
}

/* ── The oath ── */
.oath {
  padding: clamp(96px, 10vw, 180px) var(--m) clamp(72px, 7vw, 120px);
}
.clauses {
  position: relative;
  display: grid;
  gap: 0.42em;
  margin-top: clamp(48px, 6vw, 104px);
  font: 300 clamp(27px, 3.3vw, 54px) / 1.34 var(--large);
  letter-spacing: -0.018em;
}
.clause {
  display: grid;
  grid-template-columns: minmax(0, 1fr) clamp(200px, 20vw, 340px);
  column-gap: 4vw;
  align-items: end;
}
.law {
  text-wrap: balance;
  opacity: 0.26;
  transition: opacity 0.7s ease;
}
.clause--read .law {
  opacity: 1;
}
.marked {
  white-space: nowrap;
}
.marked--loop {
  margin: 0 0.2em; /* room for the pen */
}
.note {
  color: var(--pen);
  font: italic 400 clamp(20px, 1.75vw, 28px) / 1.3 Literata, Georgia, serif;
  letter-spacing: 0;
  opacity: 0;
  transition: opacity 0.5s ease 0.9s;
}
.clause--read .note {
  opacity: 1;
}
.source {
  margin-top: clamp(36px, 3.6vw, 60px);
  color: var(--quiet);
  font-size: 16px;
}

/* ── Words fly off, paper stays ── */
.firm {
  --edge-paint: var(--ink);
  --edge-ground: var(--paper);
  color: var(--paper);
}
.firm-edge {
  margin-bottom: -1px;
}
.firm-in {
  padding: 0 var(--m);
  background: var(--ink);
}
.flight {
  --size: min(14.4vw, 34svh, 300px);
  height: 175svh;
  padding-top: calc(50svh - var(--size) * 0.55);
}
.flying {
  position: sticky;
  top: calc(50svh - var(--size) * 0.55);
  margin-left: -0.04em;
  font: 210 var(--size) / 1 var(--large);
  letter-spacing: -0.045em;
}
.flying :deep(.line) {
  display: inline-block;
}
.flying :deep(.line + .line) {
  margin-left: 0.22em;
}
.flying :deep(.letter) {
  will-change: transform, opacity;
}
.sheet {
  position: relative;
  width: min(100%, max(1010px, 64vw));
  margin: -42svh 0 0 auto; /* it comes while the last letters leave */
  scroll-margin-top: 10svh;
  padding: clamp(36px, 5vw, 92px) clamp(28px, 5vw, 92px) clamp(44px, 5vw, 92px);
  background: var(--paper);
  color: var(--ink);
}
.stays {
  font: 210 min(10.4vw, 158px) / 1 var(--large);
  letter-spacing: -0.045em;
}
.fields {
  margin-top: clamp(28px, 3.4vw, 60px);
  font: 300 clamp(24px, 2.3vw, 38px) / 1.36 var(--large);
  letter-spacing: -0.012em;
}
.terms {
  margin-top: 1.1em;
  font-size: clamp(18px, 1.4vw, 22px);
}
.sign {
  position: relative;
  width: min(100%, 380px);
  margin: clamp(140px, 10.5vw, 180px) 0 0 auto; /* room for the pen */
}
.sign p {
  margin-top: 6px;
  color: var(--quiet);
  font-size: 16px;
  text-align: center;
}
.nib {
  position: absolute;
  bottom: 30px;
  left: -6px;
  width: 300px;
}

/* ── One word ── */
.urgent {
  margin-top: -1px;
  will-change: transform; /* a layer of its own: where it ends between two pixels, no line shows */
  padding: clamp(64px, 6.6vw, 112px) var(--m) clamp(48px, 5vw, 84px);
  background: var(--pen);
  color: #fff;
}
.urgent :focus-visible {
  outline-color: #fff;
}
.urgent h2 {
  font: 300 clamp(24px, 2.5vw, 42px) / 1.25 var(--large);
  letter-spacing: -0.012em;
}
.one {
  margin-left: -0.05em;
  font: 210 min(21.6vw, 400px) / 1.02 var(--large);
  letter-spacing: -0.055em;
  white-space: nowrap;
}
.urgent-foot {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: end;
  gap: 24px 48px;
  margin-top: clamp(16px, 2vw, 36px);
}
.urgent-foot > :first-child {
  max-width: 27em;
}
.number {
  font-size: clamp(31px, 3.3vw, 56px);
  font-weight: 500;
  line-height: 1.1;
  letter-spacing: -0.03em;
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

/* ── The word goes to the visitor ── */
.contact {
  display: grid;
  grid-template-columns: minmax(0, 6fr) minmax(0, 6fr);
  column-gap: 96px;
  padding: clamp(88px, 9vw, 150px) var(--m) 96px;
}
.caret {
  display: inline-block;
  width: 0.05em;
  min-width: 3px;
  height: 0.86em;
  margin-left: 0.07em;
  background: var(--pen);
  vertical-align: -0.12em;
}
.caret--on {
  animation: p9-blink 1.1s steps(1) 4;
}
@keyframes p9-blink {
  50% {
    opacity: 0;
  }
}
.promise {
  margin-top: 28px;
  font-size: clamp(20px, 1.6vw, 25px);
}
.contact address {
  display: grid;
  gap: 20px;
  margin-top: 44px;
}
.contact .big {
  font-size: clamp(19px, 1.55vw, 24px);
  font-weight: 500;
  overflow-wrap: anywhere;
}
.fine {
  display: flex;
  align-items: center;
  gap: 24px;
  max-width: 480px;
  margin-top: 48px;
  color: var(--quiet);
  font-size: 16px;
}
.envelope {
  flex: none;
  width: 132px;
}
.contact-form {
  --cf-ink: var(--ink);
  --cf-on-ink: var(--paper);
  --cf-muted: var(--quiet);
  --cf-line: #8486a0;
  --cf-field: transparent;
  --cf-border: 0 0 1px;
  --cf-pad: 0px;
  --cf-accent: var(--pen);
  --cf-accent-ink: #fff;
  --cf-accent-hover: var(--ink);
  --cf-focus: var(--pen);
}
.contact-form :deep(.cf-title) {
  font: 300 36px / 1.15 var(--large);
  letter-spacing: -0.02em;
}

/* ── Up to 1000 px ── */
@media (max-width: 1000px) {
  .sign {
    margin-top: 196px;
  }
  .contact {
    grid-template-columns: minmax(0, 1fr);
    row-gap: 80px;
  }
}

/* ── Upright screens: he below the text ── */
@media (max-aspect-ratio: 1/1) {
  .hero {
    grid-template: none / minmax(0, 1fr);
    row-gap: 40px;
    height: auto;
    min-height: 0;
    padding-top: 148px;
  }
  .slogan {
    font-size: 30vw;
  }
  .signature {
    padding-top: 0;
  }
  .signature img {
    width: min(72vw, 560px);
    height: auto;
  }
  .clause {
    grid-template-columns: minmax(0, 1fr);
  }
  .note {
    margin: 0.45em 0 0.7em 36px;
  }
  .flight {
    --size: min(25vw, 20svh);
    padding-top: calc(50svh - var(--size));
  }
  .flying {
    top: calc(50svh - var(--size));
  }
  .flying :deep(.line) {
    display: block;
  }
  .flying :deep(.line + .line) {
    margin-left: 0;
  }
  .sheet {
    margin-right: calc(var(--m) * -1);
  }
}

/* ── Phones ── */
@media (max-width: 767.98px) {
  .p9 {
    --m: 20px;
    font-size: 17px;
  }
  .hero {
    padding-top: 128px;
  }
  .marked {
    margin: 0;
    white-space: normal;
  }
  .btn {
    flex: 1 0 100%; /* one under the other in any font, so that nothing jumps when it arrives */
  }
  .tel {
    font-size: 18px;
  }
  .sheet {
    width: calc(100% + 4px);
  }
  .stays {
    font-size: 13.4vw;
  }
  .sign {
    margin-top: 144px;
  }
  .nib {
    width: 210px;
  }
  .urgent-foot {
    grid-template-columns: minmax(0, 1fr);
  }
  .fine {
    align-items: start;
  }
  .envelope {
    width: 92px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .law {
    opacity: 1;
    transition: none;
  }
  .note {
    opacity: 1;
    transition: none;
  }
  .flight {
    height: auto;
    padding: clamp(48px, 6vw, 110px) 0 clamp(56px, 7vw, 128px);
  }
  .flying {
    position: static;
  }
  .sheet {
    margin-top: 0;
  }
  .caret--on {
    animation: none;
  }
  .btn {
    transition: none;
  }
}
</style>
