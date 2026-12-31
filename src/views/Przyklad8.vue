<!--
  Przykład 8 · Rozmowa

  "Słucham." is what a Pole says when answering the phone, and what an advocate does first. The
  page is a conversation: the reader asks, he answers, in dialogue dashes as in a Polish book. On
  wide screens he stays opposite the reader while the questions pass; behind him a lantern-coloured
  disc rises, a little further with every question.

  Two voices, one typeface (Commissioner): questions light and plain, answers firmer, with flared
  stroke ends (axis FLAR).

  Colours, 60 / 30 / 10: dusk blue, fog, lantern yellow; ink for text on the two light ones.
  One markup for all widths; only the header differs (phone or desktop).
-->
<script setup>
import '../assets/h8/fonts/fonts.css';
import { BLOG_SITES } from '../components/blog/sites';
import ContactForm from '../components/contact/ContactForm.vue';
import { SiteNavDesktop, SiteNavMobile } from '../components/nav';
import { ADDRESS, CTA, EMAIL, PHONE } from '../components/nav/content';
import { useBodyBackground } from '../composables/useBodyBackground';
import { useIsMobile } from '../composables/useIsMobile';

const isMobile = useIsMobile();
useBodyBackground(isMobile, { desktop: '#35505E', mobile: '#35505E' });
// The menu lists the sections of this page named in components/blog/sites.js, and the blog.
const SITE = BLOG_SITES.p8;

const TALK = [
  ['Kto poprowadzi moją sprawę?', 'Ja. Od pierwszej rozmowy do\u00a0końca.'],
  ['W jakich sprawach Pan pomaga?', 'Zajmuję się prawem karnym, cywilnym, spadkowym i\u00a0rodzinnym oraz sprawami dotyczącymi nieruchomości.'],
  ['Co usłyszę na pierwszym spotkaniu?', 'Jaka jest sytuacja, co\u00a0można zrobić i\u00a0ile to kosztuje.'],
  ['Kiedy poznam cenę?', 'Zanim zacznę. Zapiszemy ją w\u00a0umowie.'],
  ['Kto się o\u00a0tym dowie?', 'Ode mnie nikt. Obowiązuje mnie tajemnica adwokacka.'],
  ['Muszę przyjechać do Piaseczna?', 'Nie. Możemy porozmawiać online.'],
  ['Jak długo czeka się na odpowiedź?', 'Najwyżej dwa dni robocze.'],
];
</script>

<template>
  <div class="p8">
    <div class="top">
      <SiteNavMobile v-if="isMobile" theme="p8" :sections="SITE.sections" :blog="SITE.blog" />
      <SiteNavDesktop v-else theme="p8" :sections="SITE.sections" :blog="SITE.blog" />
    </div>

    <main>
      <div class="talk">
        <section class="hero">
          <p class="say">Słucham.</p>
          <div class="lead">
            <h1>Kancelaria Adwokacka Piaseczno</h1>
            <p>Pomagam osobom prywatnym i&nbsp;małym firmom. Spotykamy się w&nbsp;kancelarii lub online.</p>
            <div class="act">
              <a class="btn" :href="CTA.href">{{ CTA.label }}</a>
              <a class="tel" :href="PHONE.href">{{ PHONE.label }}</a>
            </div>
          </div>
        </section>

        <div class="scene">
          <div class="path"><div class="disc"></div></div>
          <img class="portrait" src="../assets/team/jakub-smooth.webp" width="1110" height="1898" alt="Adwokat Jakub Pyszyński w todze z zielonym żabotem" fetchpriority="high" />
        </div>

        <section id="pytania" class="questions" aria-labelledby="p8-questions">
          <h2 id="p8-questions" class="sr">Pytania i&nbsp;odpowiedzi</h2>
          <dl>
            <div v-for="[question, answer] in TALK" :key="question" class="pair">
              <dt class="ask">{{ question }}</dt>
              <dd class="answer">{{ answer }}</dd>
            </div>
          </dl>
        </section>
      </div>

      <section class="urgent" aria-labelledby="p8-urgent">
        <h2 id="p8-urgent" class="ask">A&nbsp;jeśli sprawa nie może czekać?</h2>
        <p class="answer">Proszę dzwonić. <a :href="PHONE.href">{{ PHONE.label }}</a></p>
      </section>

      <section id="kontakt" class="contact" aria-label="Kontakt">
        <div class="contact-info">
          <h2 class="h2">Proszę mówić.</h2>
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
.p8 {
  --dusk: #35505e;
  --fog: #eef1ec;
  --lantern: #f0b45c;
  --ink: #14222a;
  --haze: #cdd8da; /* fog, a little darker, for the quieter voice on dusk */
  --m: 72px; /* side margin, the same as in the header */
  position: relative;
  overflow-x: clip;
  background: var(--dusk);
  color: var(--fog);
  font-family: Commissioner, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Arial, sans-serif;
  font-size: 18px;
  line-height: 1.55;
}
.p8 *,
.p8 *::before {
  box-sizing: border-box;
}
/* resets without weight, so that any class below outranks them */
:where(.p8 :is(h1, h2, h3, p, dl, dt, dd, address)) {
  margin: 0;
  padding: 0;
  font-style: normal;
}
:where(.p8 a) {
  color: inherit;
}
.p8 :focus-visible {
  outline: 3px solid var(--lantern);
  outline-offset: 4px;
}
.sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.top {
  position: absolute;
  inset: 0 0 auto;
  z-index: 3;
}

/* ── The conversation: text on the left, he on the right, staying in place ── */
.talk {
  --h: min(100svh, 1000px, 80vw); /* height of the scene */
  display: grid;
  grid-template: auto auto / minmax(0, 57fr) minmax(0, 43fr);
  view-timeline: --p8-talk block;
}
.hero {
  position: relative;
  z-index: 1;
  grid-area: 1 / 1;
  display: flex;
  flex-direction: column;
  min-height: 100svh;
  padding: 190px 0 72px var(--m);
}
.say {
  font-size: clamp(120px, 12.6vw, 236px);
  font-variation-settings: 'FLAR' 100;
  font-weight: 500;
  line-height: 1;
  letter-spacing: -0.045em;
  text-indent: -0.04em;
  white-space: nowrap;
}
.lead {
  max-width: 500px;
  margin-top: auto;
  padding-top: 48px;
}
.lead h1 {
  font-size: 23px;
  font-variation-settings: 'FLAR' 100;
  font-weight: 600;
  line-height: 1.3;
}
.lead p {
  margin-top: 10px;
  font-size: 19px;
  text-wrap: pretty;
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
  color: var(--ink);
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

.scene {
  position: sticky;
  top: calc(100svh - var(--h));
  grid-area: 1 / 2 / 3;
  align-self: start;
  height: var(--h);
  overflow: hidden;
  overflow: clip;
  overflow-clip-margin: content-box;
}
.portrait {
  --w: max(42vw, (var(--h) - 130px) * 0.5848); /* never shorter than the scene */
  position: absolute;
  top: 130px;
  left: 50%;
  width: var(--w);
  max-width: none;
  height: auto;
  translate: -52% 0;
}
.path {
  position: absolute;
  top: 33%;
  left: 6%;
  width: min(36vw, 60svh);
}
.disc {
  aspect-ratio: 1;
  border-radius: 50%;
  background: var(--lantern);
  animation: p8-rise 1.6s cubic-bezier(0.2, 0.7, 0.2, 1) backwards;
}
@keyframes p8-rise {
  from {
    transform: translateY(115%);
  }
}
/* It rises on as the conversation goes. */
@supports (animation-timeline: view()) {
  @media (min-width: 1000.02px) and (prefers-reduced-motion: no-preference) {
    .path {
      animation: p8-on linear both;
      animation-timeline: --p8-talk;
      animation-range: contain 0% contain 100%;
    }
  }
}
@keyframes p8-on {
  to {
    transform: translate(34%, -52%);
  }
}

.questions {
  position: relative;
  z-index: 1;
  grid-area: 2 / 1;
  padding: 72px 0 clamp(120px, 14vw, 220px) var(--m);
}
.pair + .pair {
  margin-top: clamp(64px, 7vw, 112px);
}
/* Dialogue dashes, hanging in the margin so that the words line up. */
.ask,
.answer {
  position: relative;
}
.ask::before,
.answer::before {
  content: '— ';
  content: '— ' / ''; /* not read out */
  position: absolute;
  right: 100%;
  margin-right: 0.28em;
}
.ask {
  color: var(--haze);
  font-size: clamp(20px, 1.75vw, 28px);
  font-weight: 300;
  line-height: 1.4;
}
.answer {
  max-width: 17em;
  margin-top: 0.3em;
  font-size: clamp(29px, 3vw, 50px);
  font-variation-settings: 'FLAR' 100;
  font-weight: 500;
  line-height: 1.2;
  letter-spacing: -0.02em;
}

/* ── Urgent: the last question ── */
.urgent {
  position: relative;
  padding: clamp(80px, 8.4vw, 136px) var(--m);
  background: var(--lantern);
  color: var(--ink);
}
.urgent .ask {
  color: var(--ink);
  font-weight: 400;
}
.urgent .answer {
  max-width: none;
  margin-top: 0.12em;
  font-size: clamp(38px, 7vw, 128px);
  line-height: 1.06;
  letter-spacing: -0.04em;
}
.urgent .answer::before {
  /* the same dash as above; a letter-sized one would not fit the margin */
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
.urgent :focus-visible,
.contact :focus-visible {
  outline-color: var(--ink);
}

/* ── Contact ── */
.contact {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
  column-gap: 96px;
  padding: clamp(88px, 9vw, 148px) var(--m) 96px;
  background: var(--fog);
  color: var(--ink);
}
.h2 {
  font-size: clamp(48px, 6vw, 100px);
  font-variation-settings: 'FLAR' 100;
  font-weight: 500;
  line-height: 1;
  letter-spacing: -0.04em;
  text-indent: -0.04em;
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
  font-size: clamp(19px, 1.65vw, 25px);
  font-weight: 600;
  overflow-wrap: anywhere;
}
.note {
  max-width: 28em;
  margin-top: 56px;
  color: var(--dusk);
  font-size: 16px;
}
.contact-form {
  --cf-ink: var(--ink);
  --cf-on-ink: var(--fog);
  --cf-muted: var(--dusk);
  --cf-line: var(--dusk);
  --cf-field: transparent;
  --cf-accent: var(--lantern);
  --cf-accent-ink: var(--ink);
  --cf-accent-hover: #f6c780;
  --cf-focus: var(--dusk);
  --cf-border: 0 0 1px; /* lines to write on */
  --cf-pad: 0px;
  --cf-btn-radius: 20px 20px 20px 0;
}
.contact-form :deep(.cf-title) {
  font-size: 34px;
  font-variation-settings: 'FLAR' 100;
  font-weight: 500;
  letter-spacing: -0.02em;
}

/* ── Up to 1000 px: he sits at his desk between the headline and the questions ── */
@media (max-width: 1000px) {
  .talk {
    display: block;
  }
  .hero {
    display: block;
    min-height: 0;
    padding: 170px var(--m) 0;
  }
  .say {
    font-size: min((100vw - 2 * var(--m)) * 0.235, 220px);
  }
  .scene {
    position: relative;
    top: auto;
    height: auto;
    aspect-ratio: 1.12;
    max-height: 760px;
    margin-top: 0;
    border-bottom: 4px solid var(--lantern); /* the edge of the desk */
  }
  .portrait {
    --w: 72%;
    top: 7%;
    translate: -50% 0;
  }
  .path {
    top: 24%;
    left: 10%;
    width: 60%;
  }
  .lead {
    max-width: 560px;
    padding-top: 40px;
  }
  .questions {
    padding: 112px var(--m) 120px;
  }
  .contact {
    grid-template-columns: minmax(0, 1fr);
    row-gap: 80px;
  }
}

/* ── Phones ── */
@media (max-width: 767.98px) {
  .p8 {
    --m: 20px;
    font-size: 17px;
  }
  .hero {
    padding-top: 128px;
  }
  .lead {
    padding-top: 28px;
  }
  .lead p {
    font-size: 18px;
  }
  .act {
    margin-top: 24px;
  }
  .questions,
  .urgent,
  .contact {
    padding-left: calc(var(--m) + 26px); /* room for the dashes */
  }
  .questions {
    padding-block: 88px 96px;
  }
  .answer {
    max-width: none;
  }
  .urgent .answer {
    font-size: min(10.4vw, 64px); /* the number fits the line */
  }
  .contact {
    padding-left: var(--m);
    padding-bottom: 96px; /* room for the up button below the form */
  }
}
@media (prefers-reduced-motion: reduce) {
  .disc {
    animation: none;
  }
  .btn {
    transition: none;
  }
}
</style>
