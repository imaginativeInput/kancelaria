<!--
  Przykład 12 · Wyjście

  "Szukam wyjścia." A dark room; he stands in the doorway and the door behind him opens onto the
  sky. Scrolling walks through it, and the light wipes the slogan into "Bywa więcej niż jedno."
  Outside stand four doors that the law leaves ajar. Then three rooms one behind the other, his
  rules, and beyond the last one the open sky.

  Bagnard for the large type: its letters go back to an inscription that a prisoner of the
  Napoleonic wars cut into stone. Instrument Sans for the rest. The clouds are drawn by a script.

  Colours, 60 / 30 / 10: sky, umber, the orange of the doors.
  One markup for all widths; only the header differs (phone or desktop).
-->
<script setup>
import { ref } from 'vue';
import '../assets/h12/fonts/fonts.css';
import sky from '../assets/h12/chmury.webp';
import { BLOG_SITES } from '../components/blog/sites';
import ContactForm from '../components/contact/ContactForm.vue';
import AjarDoor from '../components/doors/AjarDoor.vue';
import Corridor from '../components/doors/Corridor.vue';
import OpenDoor from '../components/doors/OpenDoor.vue';
import { SiteNavDesktop, SiteNavMobile } from '../components/nav';
import { ADDRESS, CTA, EMAIL, PHONE } from '../components/nav/content';
import { useBodyBackground } from '../composables/useBodyBackground';
import { useInView } from '../composables/useInView';
import { useIsMobile } from '../composables/useIsMobile';

const isMobile = useIsMobile();
useBodyBackground(isMobile, { desktop: '#C6DFEC', mobile: '#C6DFEC' });
// The menu lists the sections of this page named in components/blog/sites.js, and the blog.
const SITE = BLOG_SITES.p12;

// What the law leaves open. Checked against the unified texts of the codes of November and
// December 2026: art. 367 § 1 k.p.c. and art. 444 § 1 k.p.k.; art. 246 § 1 k.p.k.; art. 505 k.p.c.
// (after "zarzuty" in "postępowanie nakazowe" the order stays in force); art. 1020 k.c.
const DOORS = [
  { name: 'Wyrok', exit: 'Apelacja', text: 'Sprawę oceni sąd drugiej instancji.' },
  { name: 'Zatrzymanie', exit: 'Zażalenie', text: 'Sąd zbada, czy było zasadne i\u00a0legalne.' },
  { name: 'Nakaz zapłaty', exit: 'Sprzeciw', text: 'W\u00a0postępowaniu upominawczym nakaz traci moc w\u00a0zaskarżonej części.' },
  { name: 'Długi w\u00a0spadku', exit: 'Odrzucenie spadku', text: 'Kto odrzuca spadek, nie dziedziczy jego długów.' },
];
const doors = ref(null);
const seen = useInView(doors, '-30%'); // then they come ajar, and the first one opens
const opened = ref([true, false, false, false]);

const ROOMS = [
  { text: 'Na\u00a0progu podaję cenę.', wall: '#2B1A12', floor: '#1D100A', shine: '#8A4524', ink: '#C6DFEC' },
  { text: 'W\u00a0środku zostaje tajemnica.', wall: '#DE6B2F', floor: '#B9531F', ink: '#2B1A12' },
];
</script>

<template>
  <div class="p12" :style="{ '--clouds': `url(${sky})` }">
    <div class="top">
      <SiteNavMobile v-if="isMobile" theme="p12" :sections="SITE.sections" :blog="SITE.blog" />
      <SiteNavDesktop v-else theme="p12" :sections="SITE.sections" :blog="SITE.blog" />
    </div>

    <main>
      <section class="hero">
        <OpenDoor class="scene">
          <template #dark>
            <div class="room">
              <p class="slogan">Szukam wyjścia.</p>
              <div class="lead">
                <h1>Kancelaria Adwokacka Piaseczno</h1>
                <p>Pomagam osobom prywatnym i&nbsp;małym firmom. W&nbsp;kancelarii lub online.</p>
              </div>
            </div>
          </template>
          <template #light>
            <div class="clouds"></div>
            <p class="slogan slogan--light">Bywa więcej niż&nbsp;jedno.</p>
          </template>
          <img class="figure" src="../assets/team/jakub-smooth.webp" width="1110" height="1898" alt="Adwokat Jakub Pyszyński w todze z zielonym żabotem stoi w otwartych drzwiach, za nim niebo" fetchpriority="high" />
          <div class="act">
            <a class="btn" :href="CTA.href">{{ CTA.label }}</a>
            <a class="tel" :href="PHONE.href">{{ PHONE.label }}</a>
          </div>
        </OpenDoor>
      </section>

      <section id="kancelaria" class="about" aria-label="Kancelaria">
        <p class="slogan slogan--still">Bywa więcej niż&nbsp;jedno.</p>
        <p class="sentence">Zajmuję się prawem karnym, cywilnym, spadkowym i&nbsp;rodzinnym oraz sprawami dotyczącymi nieruchomości.</p>
      </section>

      <section id="wyjscia" class="exits" aria-labelledby="p12-exits">
        <h2 id="p12-exits" class="h2">Prawo zostawia uchylone&nbsp;drzwi. Po&nbsp;terminie się&nbsp;zamykają.</h2>
        <div ref="doors" class="doors">
          <AjarDoor v-for="(door, i) in DOORS" :key="door.name" v-bind="door" :shut="!seen" :open="seen && opened[i]" :style="{ '--n': i }" @update:open="opened[i] = $event" />
        </div>
      </section>

      <section id="zasady" class="rules" aria-label="Zasady">
        <Corridor :rooms="ROOMS">
          <div class="outside">
            <div class="clouds"></div>
            <p>Do&nbsp;wyjścia <br />idę z&nbsp;Państwem.</p>
          </div>
        </Corridor>
      </section>

      <section class="urgent" aria-labelledby="p12-urgent">
        <h2 id="p12-urgent">Proszę nie&nbsp;pukać. <br />Proszę dzwonić.</h2>
        <div>
          <p>Po zatrzymaniu lub tuż przed terminem liczy się każda godzina.</p>
          <p class="number"><a :href="PHONE.href">{{ PHONE.label }}</a></p>
        </div>
      </section>

      <section id="kontakt" class="contact" aria-labelledby="p12-contact">
        <div class="contact-info">
          <h2 id="p12-contact" class="h2">Lokal 117. Proszę wejść.</h2>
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
.p12 {
  --sky: #c6dfec;
  --umber: #2b1a12;
  --orange: #de6b2f;
  --white: #f5fafc; /* clouds, and what lies behind the doors */
  --quiet: #50423a; /* umber on sky, for secondary text */
  --m: 72px; /* side margin, the same as in the header */
  --serif: 'Bagnard PL', Georgia, 'Times New Roman', serif;
  position: relative;
  overflow-x: clip;
  background: var(--sky);
  color: var(--umber);
  font-family: 'Instrument Sans', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Arial, sans-serif;
  font-size: 18px;
  line-height: 1.5;
}
.p12 *,
.p12 *::before {
  box-sizing: border-box;
}
/* resets without weight, so that any class below outranks them */
:where(.p12 :is(h1, h2, p, address)) {
  margin: 0;
  font-style: normal;
  font-weight: 400;
}
:where(.p12 a) {
  color: inherit;
}
.p12 :focus-visible {
  outline: 3px solid currentColor;
  outline-offset: 4px;
}
.top {
  position: absolute;
  inset: 0 0 auto;
  z-index: 5;
}
.h2 {
  font: 400 clamp(42px, 5.6vw, 96px) / 1 var(--serif);
  letter-spacing: -0.02em;
  text-wrap: balance;
}
.clouds {
  position: absolute;
  inset: 0;
  background: var(--clouds) calc(40% + var(--drift, 0%)) 0 / max(100%, 1500px) auto repeat-x;
}

/* ── Opening: the door ── */
.hero {
  position: relative;
}
.scene {
  --door: var(--orange);
  --room: var(--umber);
  --big: min((49.2vw - var(--m) - 30px) / 3.5, 20.5svh, 226px); /* the slogan ends short of the doorway */
  --y: calc(118px + 4.6svh); /* where the doorway and the slogan begin */
  --head: calc(var(--y) + 34px); /* where he begins */
  --wide: min(35vw, 60svh); /* and how wide he is, unless that would leave his feet in the air */
  height: 215svh;
  background: linear-gradient(var(--umber) 50%, var(--sky) 50%); /* shows only between two pixels, if at all */
}
.scene :deep(.stage) {
  height: calc(100svh + 2px);
  min-height: 600px;
}
.scene :deep(.opening) {
  top: var(--y);
  bottom: 14%;
  left: 49.2%;
  width: 34%;
}
.scene :deep(.light) {
  background: var(--sky);
}
.room {
  position: absolute;
  inset: 0;
  background: linear-gradient(var(--umber) 86%, #1d100a 86%);
  color: var(--sky);
}
.scene :deep(.stage--out) .room {
  visibility: hidden;
}
.slogan {
  position: absolute;
  top: var(--y);
  left: calc(var(--m) - 0.04em);
  width: min-content;
  font: 400 var(--big) / 0.88 var(--serif);
  letter-spacing: -0.025em;
}
.slogan--light {
  width: 5.2em;
  font-size: calc(var(--big) * 0.8);
  color: var(--umber);
}
.slogan--still {
  display: none;
}
.lead {
  position: absolute;
  bottom: calc(6svh + 82px);
  left: var(--m);
  max-width: min(25em, 49.2% - var(--m) - 20px);
}
.lead h1 {
  margin-bottom: 4px;
  font-size: 18px;
  font-weight: 600;
}
.act {
  position: absolute;
  bottom: 6svh;
  left: var(--m);
  display: flex;
  align-items: center;
  gap: 28px;
}
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 58px;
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
.tel {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0 14px;
  background: color-mix(in srgb, var(--umber) calc(var(--way, 0) * 100%), transparent); /* as the light comes */
  color: var(--sky);
  font-size: 19px;
  font-weight: 500;
  text-decoration-thickness: 1px;
  text-underline-offset: 7px;
}
.act :focus-visible {
  outline-color: var(--orange);
}
.figure {
  position: absolute;
  top: var(--head);
  left: 66.2%;
  width: auto;
  height: max(100% - var(--head) + 2px, var(--wide) * 1.71);
  aspect-ratio: 1110 / 1898;
  translate: -49.4% 0;
}

/* ── Out in the open ── */
.about {
  position: relative;
  margin-top: -2px; /* over the seam, which may lie between two pixels */
  border-top: 2px solid var(--umber); /* the floor he stands on, as the doors below stand on theirs */
  background: var(--sky);
  padding: clamp(64px, 7vw, 120px) var(--m) clamp(72px, 8vw, 140px);
}
.sentence {
  max-width: 21em;
  font-size: clamp(27px, 3.5vw, 58px);
  font-weight: 400;
  line-height: 1.24;
  letter-spacing: -0.03em;
}

/* ── Doors ajar ── */
.exits .h2 {
  max-width: 17em;
  padding: 0 var(--m);
}
.doors {
  --door: var(--orange);
  --room: var(--umber);
  --door-back: #b9531f;
  --light: var(--white);
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: clamp(20px, 5vw, 92px);
  margin-top: clamp(48px, 5.4vw, 96px);
  padding: 0 calc(var(--m) + 1vw) 0 calc(var(--m) + 2.6vw); /* room for the first door to swing */
  background: linear-gradient(transparent calc(100% - 2px), var(--umber) 0);
}
.doors > * {
  height: clamp(380px, 38vw, 640px);
}
.doors :deep(.leaf) {
  transition-delay: calc(var(--n) * 0.09s);
}
.doors :deep(.door--open .leaf),
.doors :deep(.door:hover .leaf) {
  transition-delay: 0s;
}

/* ── Rooms: his rules ── */
.rules {
  --l: 57%;
  --r: 79%;
  --t: 20%;
  --b: 82%;
  --vx: 68%;
  --vy: 50%;
  --deep: 6.4;
  --outside: var(--sky);
  position: relative;
  margin-top: -2px;
  background: linear-gradient(var(--umber) 50%, var(--sky) 50%);
}
.rules :deep(p) {
  position: absolute;
  top: 50%;
  left: var(--m);
  width: 4.6em;
  font: 400 min(9.4vw, 19svh, 178px) / 0.92 var(--serif);
  letter-spacing: -0.025em;
  translate: 0 -50%;
}
.outside {
  position: absolute;
  inset: 0;
  background: var(--sky);
}
.outside .clouds {
  background-position-x: 78%;
}
.rules .outside p {
  width: max-content;
  max-width: calc(100% - 2 * var(--m));
  opacity: var(--out, 1);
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
  font-size: clamp(20px, 1.6vw, 25px);
}
.contact address {
  display: grid;
  gap: 20px;
  margin-top: 44px;
}
.contact .big {
  font-size: clamp(19px, 1.5vw, 23px);
  font-weight: 600;
  overflow-wrap: anywhere;
}
.fine {
  max-width: 28em;
  margin-top: 40px;
  color: var(--quiet);
  font-size: 16px;
}
.contact-form {
  --cf-ink: var(--umber);
  --cf-on-ink: var(--sky);
  --cf-muted: var(--quiet);
  --cf-line: #6d7d86;
  --cf-field: var(--white);
  --cf-accent: var(--orange);
  --cf-accent-ink: var(--umber);
  --cf-accent-hover: var(--white);
  --cf-focus: var(--umber);
}
.contact-form :deep(.cf-title) {
  font: 400 36px / 1.1 var(--serif);
  letter-spacing: -0.01em;
}

/* ── Up to 1000 px ── */
@media (max-width: 1000px) {
  .doors {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0 12vw;
    background:
      linear-gradient(var(--umber) 0 0) 0 50% / 100% 2px no-repeat,
      linear-gradient(var(--umber) 0 0) 0 100% / 100% 2px no-repeat;
  }
  .doors > * {
    height: 56vw;
    margin-top: 40px;
  }
  .contact,
  .urgent {
    grid-template-columns: minmax(0, 1fr);
    row-gap: 72px;
  }
  .urgent {
    row-gap: 32px;
  }
}

/* ── Upright screens: the text above, the door below ── */
@media (max-aspect-ratio: 1/1) {
  .scene {
    --big: min(19.6vw, 11.5svh);
    --y: 124px;
    --door-y: calc(var(--y) + var(--big) * 1.76 + 118px);
    --head: calc(var(--door-y) + 20px);
    --wide: 34svh;
  }
  .scene :deep(.stage) {
    min-height: 620px;
  }
  .scene :deep(.opening) {
    top: var(--door-y);
    bottom: 15%;
    left: 17%;
    width: 61%;
  }
  .lead {
    top: calc(var(--y) + var(--big) * 1.76 + 14px);
    right: var(--m);
    bottom: auto;
    max-width: none;
  }
  .figure {
    left: 47.5%;
  }
  .scene .clouds {
    background-position-x: calc(68% + var(--drift, 0%));
  }
  .tel {
    background: var(--umber);
  }
  .rules {
    --l: 28%;
    --r: 72%;
    --t: 46%;
    --b: 88%;
    --vx: 50%;
    --vy: 64%;
    --deep: 3.6;
  }
  .rules :deep(p) {
    top: 11%;
    width: 5em;
    font-size: min(17vw, 11svh);
    translate: none;
  }
  .rules .outside p {
    font-size: min(15.2vw, 11svh);
  }
}

/* ── Tablets held upright: the buttons under the text, off his hands ── */
@media (max-aspect-ratio: 1/1) and (min-width: 768px) {
  .scene {
    --y: 138px;
    --door-y: calc(var(--y) + var(--big) * 1.76 + 196px);
    --gap: min(45vw, 34svh); /* a doorway is never wider than it is tall */
  }
  .scene :deep(.opening) {
    left: calc(47.5% - var(--gap) / 2);
    width: var(--gap);
  }
  .act {
    top: calc(var(--y) + var(--big) * 1.76 + 98px);
    bottom: auto;
  }
}

/* ── Phones ── */
@media (max-width: 767.98px) {
  .p12 {
    --m: 20px;
    font-size: 17px;
  }
  .h2 {
    font-size: min(42px, 11.4vw);
  }
  .lead {
    font-size: 16px;
    line-height: 1.4;
  }
  .act {
    right: var(--m);
    bottom: 18px;
    gap: 8px;
  }
  .scene :deep(.stage--lit) .act {
    visibility: hidden; /* makes room for the up button */
  }
  .btn {
    flex: 1;
    padding: 0 12px;
    white-space: nowrap;
  }
  .tel {
    min-height: 58px;
    font-size: 17px;
    white-space: nowrap;
  }
  .doors {
    gap: 0 28px;
    padding: 0 var(--m) 0 28px;
  }
  .doors > * {
    height: 330px;
  }
}
@media (max-width: 359.98px) {
  .lead h1 {
    font-size: 16px;
  }
  .act {
    gap: 4px;
  }
  .btn,
  .tel {
    padding: 0 7px;
    font-size: 15px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .scene {
    height: auto;
  }
  .slogan--still {
    display: block;
    position: static;
    width: auto;
    margin-bottom: 48px;
    font: 400 clamp(56px, 8.4vw, 150px) / 0.92 var(--serif);
  }
  .slogan--light {
    display: none;
  }
  .btn {
    transition: none;
  }
}
</style>
