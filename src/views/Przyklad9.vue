<!--
  Przykład 9 · Drobny druk

  "Czytam drobny druk." What others skip is his daily work. From afar he wears pinstripes; up close
  every stripe is a line of the Civil Code, and a magnifying glass shows it (PrintedRobe). The rest
  of the page turns the same idea around: statutes put into plain words, and at the end his own
  small print, in the largest letters of the page.

  One typeface, Redaction, drawn from the type of court documents. It also comes as a copy of a copy
  of a copy; the headline starts as such a copy and sharpens when the page opens.

  Colours, 60 / 30 / 10: the pink of a contract's second copy, ink, marker yellow.
  One markup for all widths; only the header differs (phone or desktop).
-->
<script setup>
import { onMounted, ref } from 'vue';
import '../assets/h9/fonts/fonts.css';
import ContactForm from '../components/contact/ContactForm.vue';
import { SiteNavDesktop, SiteNavMobile } from '../components/nav';
import { ADDRESS, CTA, EMAIL, PHONE } from '../components/nav/content';
import PrintedRobe from '../components/print/PrintedRobe.vue';
import { useBodyBackground } from '../composables/useBodyBackground';
import { useIsMobile } from '../composables/useIsMobile';

const isMobile = useIsMobile();
useBodyBackground(isMobile, { desktop: '#EFD2CB', mobile: '#EFD2CB' });
// Sections the menu links to: ids of <section>s on this page (see components/nav/content.js).
const NAV_SECTIONS = ['kancelaria', 'przeklad', 'warunki', 'kontakt'];

// The sentence with the fields of law; every second piece is marked.
const SENTENCE = ['Zajmuję się prawem ', 'rodzinnym,', ' ', 'karnym,', ' ', 'cywilnym', ' i\u00a0', 'spadkowym', ' oraz sprawami dotyczącymi ', 'nieruchomości.'];

// Plain words, then the statute word for word (unified texts of November and December 2026);
// (…) stands for words left out. Every second piece of `law` is marked.
const PLAIN = [
  {
    plain: 'Zadatek przepada albo wraca podwójnie.',
    law: ['(…) w\u00a0razie niewykonania umowy przez jedną ze stron druga strona może bez wyznaczenia terminu dodatkowego od umowy odstąpić i\u00a0', 'otrzymany zadatek zachować,', ' a\u00a0jeżeli sama go dała, może ', 'żądać sumy dwukrotnie wyższej.'],
    source: 'art.\u00a0394 §\u00a01 Kodeksu cywilnego',
  },
  {
    plain: 'Kto milczy, ten dziedziczy.',
    law: ['', 'Brak oświadczenia spadkobiercy', ' w\u00a0terminie określonym w\u00a0§\u00a01 jest jednoznaczny z\u00a0', 'przyjęciem spadku', ' z\u00a0dobrodziejstwem inwentarza.'],
    source: 'art.\u00a01015 §\u00a02 Kodeksu cywilnego',
  },
  {
    plain: 'Oskarżony może milczeć.',
    law: ['Oskarżony ma prawo składać wyjaśnienia; może jednak ', 'bez podania powodów', ' odmówić odpowiedzi na poszczególne pytania lub ', 'odmówić składania wyjaśnień.'],
    source: 'art.\u00a0175 §\u00a01 Kodeksu postępowania karnego',
  },
];

const TERMS = ['Cenę znają Państwo, zanim zacznę.', 'Zgłoszenie do\u00a0niczego nie zobowiązuje.', 'Rozmowa zostaje między nami.'];

/* The headline waits, unseen, for its copies, so that it does not jump between typefaces. If they
   are slow, or the system asks for reduced motion, it is simply there. */
const headline = ref('waiting'); // then 'sharpening' or 'sharp'
onMounted(async () => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    headline.value = 'sharp';
    return;
  }
  const copies = ['Redaction', ...[10, 20, 35, 50, 70, 100].map((grade) => `'Redaction ${grade}'`)].map((family) => document.fonts.load(`20px ${family}`));
  const ready = await Promise.race([
    Promise.all(copies).then(() => true, () => false),
    new Promise((resolve) => setTimeout(resolve, 1500, false)),
  ]);
  headline.value = ready ? 'sharpening' : 'sharp';
});
</script>

<template>
  <div class="p9">
    <div class="top">
      <SiteNavMobile v-if="isMobile" theme="p9" :sections="NAV_SECTIONS" />
      <SiteNavDesktop v-else theme="p9" :sections="NAV_SECTIONS" />
    </div>

    <main>
      <section class="hero">
        <p class="say" :class="`say--${headline}`"><span>Czytam </span><span>drobny </span><span>druk.</span></p>
        <div class="lead">
          <h1>Kancelaria Adwokacka Piaseczno</h1>
          <p>Umowy, pisma z&nbsp;sądu i&nbsp;wyroki. Pomagam osobom prywatnym i&nbsp;małym firmom, w&nbsp;kancelarii lub online.</p>
          <div class="act">
            <a class="btn" :href="CTA.href">{{ CTA.label }}</a>
            <a class="tel" :href="PHONE.href">{{ PHONE.label }}</a>
          </div>
        </div>
        <div class="figure"><PrintedRobe alt="Adwokat Jakub Pyszyński w todze z zielonym żabotem. Prążki na todze są z drobnego druku: to tekst Kodeksu cywilnego." /></div>
      </section>

      <section id="kancelaria" class="about" aria-label="Kancelaria">
        <p class="sentence"><template v-for="(piece, i) in SENTENCE" :key="i"><mark v-if="i % 2">{{ piece }}</mark><template v-else>{{ piece }}</template></template></p>
      </section>

      <section id="przeklad" class="plain" aria-labelledby="p9-plain">
        <h2 id="p9-plain" class="h2">Z&nbsp;prawniczego na&nbsp;polski</h2>
        <dl>
          <div v-for="{ plain, law, source } in PLAIN" :key="source" class="pair">
            <dt>{{ plain }}</dt>
            <dd>
              <p><template v-for="(piece, i) in law" :key="i"><mark v-if="i % 2">{{ piece }}</mark><template v-else>{{ piece }}</template></template></p>
              <p class="source">{{ source }}</p>
            </dd>
          </div>
        </dl>
      </section>

      <section class="urgent" aria-labelledby="p9-urgent">
        <h2 id="p9-urgent">Umowa do podpisu na jutro? Zatrzymanie? Proszę dzwonić.</h2>
        <p><a :href="PHONE.href">{{ PHONE.label }}</a></p>
      </section>

      <section id="warunki" class="terms" aria-labelledby="p9-terms">
        <h2 id="p9-terms">Mój drobny druk</h2>
        <ul>
          <li v-for="term in TERMS" :key="term">{{ term }}</li>
        </ul>
      </section>

      <section id="kontakt" class="contact" aria-labelledby="p9-contact">
        <div class="contact-info">
          <h2 id="p9-contact" class="h2">Kontakt</h2>
          <address>
            <p><a class="big" :href="PHONE.href">{{ PHONE.label }}</a></p>
            <p><a class="big" :href="EMAIL.href">kancelaria.jakubpyszynski<wbr />@gmail.com</a></p>
            <p>ul.&nbsp;Kościuszki&nbsp;33, lokal&nbsp;117<br />05-500 Piaseczno<br /><a :href="ADDRESS.href" target="_blank" rel="noopener">Pokaż na mapie</a></p>
            <p>pon.–pt. 9:00–17:00<br />Odpowiadam w&nbsp;ciągu dwóch dni roboczych.</p>
          </address>
          <p class="note">Nigdy nie proszę o&nbsp;kod przez telefon i&nbsp;nie wysyłam dokumentów w&nbsp;załącznikach.</p>
        </div>
        <div class="contact-form"><ContactForm /></div>
      </section>
    </main>
  </div>
</template>

<style scoped>
.p9 {
  --copy: #efd2cb; /* the pink second copy of a contract */
  --ink: #151113;
  --marker: #e9ee62;
  --quiet: #5c4643; /* ink on pink, for secondary text */
  --m: 72px; /* side margin, the same as in the header */
  --print: #f8e3dd;
  --marker-ink: var(--ink);
  position: relative;
  overflow-x: clip;
  background: var(--copy);
  color: var(--ink);
  font-family: Redaction, Georgia, 'Times New Roman', serif;
  font-size: 19px;
  line-height: 1.5;
}
.p9 *,
.p9 *::before {
  box-sizing: border-box;
}
/* resets without weight, so that any class below outranks them */
:where(.p9 :is(h1, h2, h3, p, ul, li, dl, dt, dd, address)) {
  margin: 0;
  padding: 0;
  font-style: normal;
  font-weight: 400;
  list-style: none;
}
:where(.p9 a) {
  color: inherit;
}
.p9 :focus-visible {
  outline: 3px solid var(--ink);
  outline-offset: 4px;
}
.p9 mark {
  padding: 0 0.06em;
  margin: 0 -0.06em;
  background: linear-gradient(transparent 7%, var(--marker) 7% 95%, transparent 95%);
  color: var(--ink);
  box-decoration-break: clone;
  -webkit-box-decoration-break: clone;
}
.top {
  position: absolute;
  inset: 0 0 auto;
  z-index: 3;
}
.h2 {
  font-size: clamp(44px, 6vw, 104px);
  line-height: 1;
  letter-spacing: -0.035em;
}

/* ── Opening ── */
.hero {
  --h: clamp(700px, 100svh, 1120px);
  --sink: 96px; /* how far the robe reaches into the next section, dissolving */
  --figure: calc(var(--h) - 124px + var(--sink)); /* its height; the width is 0.585 of it */
  position: relative;
  z-index: 1;
  display: grid;
  grid-template: 1fr auto / minmax(0, 1fr) auto;
  height: var(--h);
  padding: 138px 0 0 var(--m);
}
.say {
  grid-area: 1 / 1;
  /* three lines above the text, and never wider than the room beside him */
  font-size: min((var(--h) - 392px) * 0.375, (100vw - 2 * var(--m) - 48px - var(--figure) * 0.585) / 3.1);
  line-height: 0.88;
  letter-spacing: -0.045em;
  text-indent: -0.03em;
  white-space: nowrap;
}
.say span {
  display: block;
}
.say--waiting {
  visibility: hidden;
}
.say--sharpening {
  animation: p9-sharpen 0.9s step-end;
}
/* a copy of a copy of a copy, read ever more clearly */
@keyframes p9-sharpen {
  0% {
    font-family: 'Redaction 100';
  }
  22% {
    font-family: 'Redaction 70';
  }
  40% {
    font-family: 'Redaction 50';
  }
  56% {
    font-family: 'Redaction 35';
  }
  72% {
    font-family: 'Redaction 20';
  }
  86% {
    font-family: 'Redaction 10';
  }
}
.lead {
  grid-area: 2 / 1;
  max-width: 560px;
  padding: 20px 24px 48px 0;
}
.lead h1 {
  font-size: 24px;
  font-weight: 700;
  line-height: 1.3;
}
.lead p {
  margin-top: 8px;
  text-wrap: pretty;
}
.act {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px 30px;
  margin-top: 26px;
}
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 62px;
  padding: 0 32px;
  background: var(--marker);
  font-weight: 700;
  text-decoration: none;
  transition: background-color 0.2s ease, color 0.2s ease;
}
.btn:hover {
  background: var(--ink);
  color: var(--marker);
}
.tel {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  font-size: 21px;
  font-weight: 700;
  text-decoration-thickness: 1px;
  text-underline-offset: 7px;
}
.figure {
  --robe-fade: calc(var(--sink) * 1.15);
  grid-area: 1 / 2 / 3;
  align-self: end;
  margin: 0 var(--m) calc(var(--sink) * -1) 0;
}
.figure > :deep(*) {
  height: var(--figure);
}

/* ── What he does: the robe runs into this part of the page ── */
.about {
  padding: clamp(88px, 9vw, 150px) var(--m) clamp(96px, 10vw, 168px);
  background: var(--ink);
  color: var(--copy);
}
.sentence {
  max-width: 19.5em;
  font-size: clamp(32px, 4.7vw, 82px);
  line-height: 1.22;
  letter-spacing: -0.03em;
  text-wrap: balance;
}

/* ── Statutes in plain words ── */
.plain {
  padding: clamp(96px, 10vw, 168px) var(--m);
}
.pair {
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 4fr);
  gap: 24px clamp(40px, 7vw, 120px);
  align-items: end;
  margin-top: clamp(64px, 7vw, 120px);
}
.pair dt {
  font-size: clamp(40px, 5.4vw, 92px);
  line-height: 1.02;
  letter-spacing: -0.035em;
  text-wrap: balance;
}
.pair dd {
  font-size: 16px;
  line-height: 1.5;
}
.source {
  margin-top: 10px;
  color: var(--quiet);
}

/* ── Urgent ── */
.urgent {
  padding: clamp(56px, 5.4vw, 92px) var(--m) clamp(60px, 5.6vw, 96px);
  background: var(--marker);
}
.urgent h2 {
  font-size: clamp(22px, 2.1vw, 34px);
  line-height: 1.3;
}
.urgent p {
  margin-top: 0.06em;
  font-size: 13.1vw;
  line-height: 1;
  letter-spacing: -0.055em;
  text-indent: -0.03em;
  white-space: nowrap;
}
.urgent a {
  text-decoration: none;
}
.urgent a:hover {
  text-decoration: underline;
  text-decoration-thickness: 0.035em;
  text-underline-offset: 0.1em;
}

/* ── His own small print ── */
.terms {
  padding: clamp(88px, 9vw, 150px) var(--m) clamp(96px, 10vw, 168px);
  background: var(--ink);
  color: var(--copy);
}
.terms h2 {
  font-size: clamp(22px, 2.1vw, 34px);
}
.terms li {
  margin-top: 0.42em;
  font-size: clamp(44px, 8.4vw, 150px);
  line-height: 0.98;
  letter-spacing: -0.045em;
  text-wrap: balance;
}
.terms ul {
  margin-top: 32px;
}

/* ── Contact ── */
.contact {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
  column-gap: 96px;
  padding: clamp(88px, 9vw, 148px) var(--m) 96px;
}
.contact address {
  display: grid;
  gap: 24px;
  margin-top: clamp(36px, 4vw, 60px);
}
.contact a {
  text-decoration-thickness: 1px;
  text-underline-offset: 6px;
}
.contact .big {
  font-size: clamp(20px, 1.7vw, 26px);
  font-weight: 700;
  overflow-wrap: anywhere;
}
.note {
  max-width: 28em;
  margin-top: 48px;
  color: var(--quiet);
  font-size: 17px;
}
.contact-form {
  --cf-ink: var(--ink);
  --cf-on-ink: var(--copy);
  --cf-muted: var(--quiet);
  --cf-line: #7d625e;
  --cf-field: #f9e9e5;
  --cf-accent: var(--marker);
  --cf-accent-ink: var(--ink);
  --cf-accent-hover: #dfe54a;
  --cf-focus: var(--ink);
}
.contact-form :deep(.cf-title) {
  font-size: 36px;
  letter-spacing: -0.02em;
}

/* ── Up to 1100 px: the headline, then he, and the text already on ink ── */
@media (max-width: 1100px) {
  .hero {
    --sink: 15vw;
    display: flex;
    flex-direction: column;
    height: auto;
    padding: 146px 0 0;
  }
  .say {
    padding: 0 var(--m);
    font-size: 25vw;
  }
  .figure {
    position: relative;
    width: 76%;
    max-width: 620px;
    margin: 2vw auto calc(var(--sink) * -1);
  }
  .figure > :deep(*) {
    height: auto;
  }
  .lead {
    --quiet: var(--copy);
    order: 1;
    max-width: none;
    padding: calc(var(--sink) + 40px) var(--m) 0;
    background: var(--ink);
    box-shadow: 0 2px var(--ink); /* no hairline before the next section */
    color: var(--copy);
  }
  .lead p {
    max-width: 30em;
  }
  .lead :focus-visible {
    outline-color: var(--marker);
  }
  .btn {
    color: var(--ink);
  }
  .btn:hover {
    background: var(--copy);
    color: var(--ink);
  }
  .contact {
    grid-template-columns: minmax(0, 1fr);
    row-gap: 72px;
  }
}
@media (max-width: 900px) {
  .pair {
    grid-template-columns: minmax(0, 1fr);
  }
  .pair dd {
    max-width: 38em;
  }
}

/* ── Phones ── */
@media (max-width: 767.98px) {
  .p9 {
    --m: 20px;
    font-size: 18px;
  }
  .hero {
    padding-top: 124px;
  }
  .contact {
    padding-bottom: 96px; /* room for the up button below the form */
  }
}
@media (prefers-reduced-motion: reduce) {
  .btn {
    transition: none;
  }
}
</style>
