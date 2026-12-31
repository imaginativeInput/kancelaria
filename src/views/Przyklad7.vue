<!--
  Przykład 7 · Nitka

  "Po nitce do kłębka" (follow the thread and you reach the ball, that is: step by step to the
  heart of the matter). One red thread runs through the whole page. It starts at the full stop of
  the headline as a tangle, carries the sentence about the fields of law, is untangled in the three
  steps of "Jak pracuję", passes behind the advocate, is seen close up where it is urgent, and is
  wound into a ball at the contact form.

  Colours, 60 / 30 / 10: mist, pine, poppy red; white only inside form fields.
  One markup for all widths; only the header differs (phone or desktop).
  The thread: components/thread. Each section draws its own stretch, from the positions of the
  elements it passes; a stretch starts where the one above ended.
-->
<script setup>
import '../assets/h7/fonts/fonts.css';
import { ref } from 'vue';
import { BLOG_SITES } from '../components/blog/sites';
import ContactForm from '../components/contact/ContactForm.vue';
import { SiteNavDesktop, SiteNavMobile } from '../components/nav';
import { ADDRESS, CTA, EMAIL, PHONE } from '../components/nav/content';
import ThreadBall from '../components/thread/ThreadBall.vue';
import ThreadLine from '../components/thread/ThreadLine.vue';
import { BALL, FALL, draw, loops, tangle } from '../components/thread/geometry';
import { useBodyBackground } from '../composables/useBodyBackground';
import { useIsMobile } from '../composables/useIsMobile';

const isMobile = useIsMobile();
useBodyBackground(isMobile, { desktop: '#E3EBE6', mobile: '#E3EBE6' });
// The menu lists the sections of this page named in components/blog/sites.js, and the blog.
const SITE = BLOG_SITES.p7;

const STEPS = [
  { title: 'Rozmawiamy.', text: 'Pierwsze spotkanie: sytuacja, możliwości, koszt.' },
  { title: 'Zapisujemy.', text: 'Umowa podaje zakres i\u00a0wynagrodzenie, zanim zacznę.' },
  { title: 'Prowadzę.', text: 'Piszę pisma, chodzę na rozprawy, mówię, co dalej.' },
];

/* ── The thread, section by section ── */
const dot = ref(null);
const mess = ref(null);
const sentence = ref(null);
const base = ref(null);
const stages = ref([]);
const photo = ref(null);
const name = ref(null);
const ballBox = ref(null);

const side = (w) => (w < 768 ? 20 : 72); // the page's side margin
const right = (w) => w - side(w) / 2; // where the thread runs down in the right margin
const left = (w) => (w < 768 ? 20 + 38 : 72 + 40); // ... and on the left, in line with the steps

function heroThread({ w, h }, at) {
  const [d, m] = [at(dot.value), at(mess.value)];
  const thread = draw(d.cx, d.cy, 0);
  const fall = tangle(m.cx, m.cy, m.w / 2, m.h / 2, FALL);
  if (m.y < d.bottom) return thread.along(fall, 170).to(right(w), h, 90, 0.45);
  // phone: the tangle lies below the headline, the text below the tangle
  thread.to(right(w), d.cy + 58, 90, 0.6).to(m.cx + m.w * 0.18, m.y + m.h * 0.5, 180, 0.5);
  return thread.along(fall, 170).to(right(w), m.bottom + 34, 90, 0.4).to(right(w), h, 90);
}

// Back and forth under the lines of the sentence, always ending on the left.
function sentenceThread({ w, h }, at) {
  const [s, b] = [at(sentence.value), at(base.value)];
  const css = getComputedStyle(sentence.value);
  const [size, step] = [parseFloat(css.fontSize), parseFloat(css.lineHeight)];
  const range = document.createRange();
  range.selectNodeContents(sentence.value);
  const x0 = s.x;
  const x1 = s.x + range.getBoundingClientRect().width;
  const rows = Math.round(s.h / step);
  const round = Math.min(0.667, (side(w) - 5) / (0.75 * step)); // as round as the margin allows
  let y = b.bottom + size * 0.33;
  let first = 0;
  if (rows % 2 === 0) {
    first = -1; // an extra run above the first line
    y -= step;
  }
  const corner = Math.min(step / 2, side(w) / 2);
  const thread = draw(right(w), 0, 90).turn(x1, y, 180, corner);
  let onLeft = false;
  for (let i = first; i < rows; i += 1) {
    onLeft = !onLeft;
    thread.to(onLeft ? x0 : x1, y, onLeft ? 180 : 0);
    if (i < rows - 1) {
      y += step;
      thread.to(onLeft ? x0 : x1, y, onLeft ? 0 : 180, round);
    }
  }
  return thread.turn(x0 - corner, y + corner, 90, corner).to(left(w), h, 90, 0.5);
}

function stepsThread({ w, h }, at) {
  const [a, b, c] = stages.value.map(at);
  const thread = draw(left(w), 0, 90);
  if (b.y > a.bottom) {
    // phone: one below the other
    thread.along(tangle(a.cx, a.y + 62, 46, 54, FALL), 170);
    thread.to(b.cx - 15, b.y, 90).along(loops(b.cx - 15, b.y, b.h * 0.78, 38, 5, true), 90);
    return thread.to(c.cx, c.y, 90).to(left(w), h, 90);
  }
  const long = Math.min(b.w * 0.72, 330);
  thread.to(left(w), a.y + a.h * 0.1, 90).along(tangle(a.x + a.h * 0.68, a.cy, a.h * 0.66, a.h * 0.56, FALL), 170);
  thread.to(b.x, b.cy + b.h * 0.2, 0).along(loops(b.x, b.cy + b.h * 0.2, long, b.h * 0.5, 6), 110);
  return thread.to(c.x, c.cy, 0).turn(right(w), h, 90, 70);
}

function lawyerThread({ w, h }, at) {
  const [p, n] = [at(photo.value), at(name.value)];
  if (p.y > n.bottom) {
    // phone: over the heading, down the right margin, then behind him
    return draw(left(w), 0, 90).turn(w / 2, 56, 0, 40).turn(right(w), p.y + 40, 90, 40).turn(p.cx, p.y + p.h * 0.5, 180, 40).turn(10, h, 90, 40);
  }
  // straight behind him and under the heading
  const y = n.bottom + 4;
  return draw(right(w), 0, 90).turn(p.cx, y, 180, 90).turn(side(w) / 2, h, 90, 36);
}

function contactThread({ w }, at) {
  const b = at(ballBox.value);
  const k = b.w / 400;
  const x = b.x > w * 0.4 ? b.x - 16 : side(w) / 2; // clear of the text, whichever side the ball is on
  return draw(x, 0, 90).to(x, b.y - 40, 90).to(b.x + BALL.end.x * k, b.y + BALL.end.y * k, BALL.end.angle, 0.55);
}
</script>

<template>
  <div class="p7">
    <SiteNavMobile v-if="isMobile" theme="p7" :sections="SITE.sections" :blog="SITE.blog" />
    <SiteNavDesktop v-else theme="p7" :sections="SITE.sections" :blog="SITE.blog" />

    <main>
      <section class="hero pad">
        <ThreadLine :build="heroThread" :seconds="3" :delay="0.25" />
        <p class="say">Po nitce <br />do kłębka<span ref="dot" class="dot"></span></p>
        <div ref="mess" class="mess"></div>
        <div class="lead">
          <h1>Kancelaria Adwokacka Piaseczno</h1>
          <p>Splątane sprawy porządkuję krok po kroku. Pomagam osobom prywatnym i&nbsp;małym firmom, w&nbsp;kancelarii lub online.</p>
          <div class="act">
            <a class="btn" :href="CTA.href">{{ CTA.label }}</a>
            <a class="tel" :href="PHONE.href">{{ PHONE.label }}</a>
          </div>
        </div>
      </section>

      <section id="kancelaria" class="fields pad" aria-label="Kancelaria">
        <ThreadLine :build="sentenceThread" :seconds="2.6" />
        <h2 ref="sentence" class="sentence"><span ref="base" class="base"></span>Zajmuję się prawem <strong>karnym</strong>, <strong>cywilnym</strong>, <strong>spadkowym</strong> i&nbsp;<strong>rodzinnym</strong> oraz sprawami dotyczącymi <strong>nieruchomości</strong>.</h2>
      </section>

      <section id="przebieg" class="steps pad" aria-labelledby="p7-steps">
        <ThreadLine :build="stepsThread" :seconds="3" />
        <h2 id="p7-steps" class="h2">Jak pracuję</h2>
        <ol class="steps-list" role="list">
          <li v-for="step in STEPS" :key="step.title" class="step">
            <div ref="stages" class="stage"></div>
            <div>
              <h3>{{ step.title }}</h3>
              <p>{{ step.text }}</p>
            </div>
          </li>
        </ol>
      </section>

      <section id="adwokat" class="lawyer pad" aria-labelledby="p7-lawyer">
        <ThreadLine :build="lawyerThread" :seconds="2.2" />
        <div class="lawyer-text">
          <h2 id="p7-lawyer" class="h2">Jedna sprawa, <br /><span ref="name">jeden adwokat</span></h2>
          <p class="lawyer-name">Jakub Pyszyński</p>
          <p>Izba Adwokacka w&nbsp;Warszawie. Od pierwszej rozmowy do końca sprawy rozmawiają Państwo ze mną.</p>
        </div>
        <img ref="photo" class="photo" src="../assets/team/jakub-smooth.webp" width="1110" height="1898" alt="Adwokat Jakub Pyszyński w todze z zielonym żabotem" loading="lazy" decoding="async" />
      </section>

      <section class="urgent pad" aria-labelledby="p7-urgent">
        <svg class="twist" aria-hidden="true">
          <defs>
            <pattern id="p7-twist" width="150" height="100%" patternUnits="userSpaceOnUse" viewBox="0 0 150 400" preserveAspectRatio="none">
              <path v-for="x in [0, 150, 300, 450]" :key="x" :d="`M${x} 0C${x - 24} 130 ${x - 226} 270 ${x - 250} 400`" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#p7-twist)" />
        </svg>
        <h2 id="p7-urgent" class="urgent-title">Po zatrzymaniu lub tuż przed terminem proszę od razu dzwonić.</h2>
        <a class="urgent-tel" :href="PHONE.href">{{ PHONE.label }}</a>
      </section>

      <section id="kontakt" class="contact pad" aria-labelledby="p7-contact">
        <ThreadLine :build="contactThread" :seconds="1.4" />
        <div class="contact-info">
          <h2 id="p7-contact" class="h2">Kontakt</h2>
          <address>
            <p><a class="big" :href="PHONE.href">{{ PHONE.label }}</a></p>
            <p><a class="big" :href="EMAIL.href">kancelaria.jakubpyszynski<wbr />@gmail.com</a></p>
            <p>ul.&nbsp;Kościuszki&nbsp;33, lokal&nbsp;117, 05-500 Piaseczno<br /><a :href="ADDRESS.href" target="_blank" rel="noopener">Pokaż na mapie</a></p>
            <p>pon.–pt. 9:00–17:00. Odpowiadam w&nbsp;ciągu dwóch dni roboczych.</p>
          </address>
        </div>
        <div ref="ballBox" class="ball-box"><ThreadBall /></div>
        <div class="panel"><ContactForm /></div>
        <p class="note">Nigdy nie proszę o&nbsp;kod przez telefon i&nbsp;nie wysyłam dokumentów w&nbsp;załącznikach.</p>
      </section>
    </main>
  </div>
</template>

<style scoped>
.p7 {
  --mist: #e3ebe6;
  --pine: #17332c;
  --poppy: #cf4526;
  --poppy-dark: #b23a1e;
  --muted: #48625a; /* pine, softened, for second-rank text on mist */
  --m: 72px; /* side margin, the same as in the header and in the script above */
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
.p7 *,
.p7 *::before {
  box-sizing: border-box;
}
/* resets without weight, so that any class below outranks them */
:where(.p7 :is(h1, h2, h3, p, ol, address)) {
  margin: 0;
  padding: 0;
  font-style: normal;
  list-style: none;
}
:where(.p7 a) {
  color: inherit;
}
.p7 :focus-visible {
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
.h2 {
  font-size: clamp(50px, 6.6vw, 108px);
  font-weight: 300;
  line-height: 1;
  letter-spacing: -0.015em;
}

/* ── Hero ── */
.hero {
  display: grid;
  grid-template: auto 1fr / minmax(0, 54fr) minmax(0, 46fr);
  min-height: min(clamp(620px, 100svh - 122px, 980px), 72vw);
  padding-block: clamp(20px, 3vw, 48px) 64px;
}
.say {
  grid-area: 1 / 1;
  font-size: clamp(76px, 12vw, 224px);
  font-weight: 300;
  line-height: 0.94;
  letter-spacing: -0.03em;
  text-indent: -0.05em; /* so that the letters, not the space around them, stand on the margin */
  white-space: nowrap;
}
.dot {
  display: inline-block;
  width: 0.105em;
  height: 0.105em;
  margin-left: 0.045em;
  border-radius: 50%;
  background: var(--poppy);
}
.mess {
  grid-area: 1 / 2 / 3;
  align-self: center;
  aspect-ratio: 1.14;
  margin: 0 -14px 4% 48px;
}
.lead {
  grid-area: 2 / 1;
  align-self: end;
  max-width: 480px;
}
.lead h1 {
  font-size: 26px;
  font-weight: 600;
  line-height: 1.25;
}
.lead p {
  margin-top: 10px;
  text-wrap: pretty;
}
.act {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px 30px;
  margin-top: 30px;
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

/* ── The sentence, carried by the thread ── */
.fields {
  padding-block: clamp(110px, 12vw, 190px) clamp(130px, 13vw, 210px);
}
.sentence {
  max-width: 18em;
  font-size: clamp(33px, 5.1vw, 84px);
  font-weight: 300;
  line-height: 1.62;
  letter-spacing: -0.012em;
}
.sentence strong {
  font-weight: 500;
}
.base {
  display: inline-block; /* its lower edge is the base line of the first line */
}

/* ── Three steps ── */
.steps {
  padding-block: clamp(88px, 9vw, 150px) clamp(96px, 10vw, 160px);
  background: var(--pine);
  color: var(--mist);
}
.steps .h2 {
  padding-left: 100px; /* room for the thread, which comes in on the left */
}
.steps-list {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0 48px;
  margin-top: clamp(28px, 3vw, 48px);
}
.stage {
  height: clamp(180px, 19vw, 290px);
}
.step h3 {
  margin-top: 18px;
  font-size: clamp(34px, 3.2vw, 52px);
  font-weight: 400;
  line-height: 1.1;
}
.step p {
  max-width: 17em;
  margin-top: 12px;
}

/* ── The advocate ── */
.lawyer {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items: end;
  padding-top: clamp(72px, 7vw, 120px);
  overflow: hidden;
}
.lawyer-text {
  align-self: center;
  padding-bottom: 72px;
}
.lawyer-name {
  margin-top: 64px;
  font-size: 30px;
  font-weight: 600;
  line-height: 1.2;
}
.lawyer-name + p {
  max-width: 23em;
  margin-top: 10px;
}
.photo {
  display: block;
  justify-self: center;
  width: min(100%, 580px);
  height: auto;
  margin-bottom: -14%;
}

/* ── Urgent: the thread seen close up ── */
.urgent {
  padding-block: clamp(80px, 8.4vw, 132px);
  overflow: hidden;
  background: var(--poppy);
  color: #fff;
}
.urgent .twist {
  position: absolute;
  inset: 0;
  z-index: 0;
  width: 100%;
  height: 100%;
}
.twist path {
  fill: none;
  stroke: var(--poppy-dark);
  stroke-width: 2.5;
  vector-effect: non-scaling-stroke;
}
.urgent-title {
  max-width: 20em;
  font-size: clamp(24px, 2.3vw, 36px);
  font-weight: 500;
  line-height: 1.3;
}
.urgent-tel {
  display: inline-block;
  margin-top: 14px;
  font-size: clamp(50px, 9.4vw, 172px);
  font-weight: 400;
  line-height: 1.05;
  letter-spacing: -0.02em;
  white-space: nowrap;
  text-decoration: none;
}
.urgent-tel:hover {
  text-decoration: underline;
  text-decoration-thickness: 0.03em;
  text-underline-offset: 0.13em;
}
.urgent :focus-visible {
  outline-color: #fff;
}

/* ── Contact, where the thread is wound up ── */
.contact {
  --thread-ground: var(--pine);
  display: grid;
  grid-template: auto 1fr auto / minmax(0, 5fr) minmax(0, 7fr);
  column-gap: 72px;
  padding-block: clamp(80px, 8vw, 128px) 56px;
  background: var(--pine);
  color: var(--mist);
}
.contact-info {
  grid-area: 1 / 1;
  padding-left: 100px;
}
.contact address {
  display: grid;
  gap: 18px;
  margin-top: 40px;
}
.contact a {
  text-decoration-thickness: 1px;
  text-underline-offset: 6px;
}
.contact .big {
  font-size: clamp(22px, 1.75vw, 28px);
  font-weight: 600;
  overflow-wrap: anywhere;
}
.contact-info :focus-visible {
  outline-color: var(--mist);
}
.ball-box {
  grid-area: 2 / 1;
  align-self: end;
  width: min(88%, 400px);
  margin: 72px 0 8px 40px;
}
.panel {
  --cf-ink: var(--pine);
  --cf-on-ink: var(--mist);
  --cf-muted: var(--muted);
  --cf-line: #6a8179;
  --cf-field: #fff;
  --cf-accent: var(--poppy);
  --cf-accent-ink: #fff;
  --cf-accent-hover: var(--poppy-dark);
  --cf-focus: var(--pine);
  --cf-radius: 12px;
  --cf-btn-radius: 999px;
  grid-area: 1 / 2 / 3;
  align-self: start;
  padding: clamp(28px, 3.6vw, 56px);
  border-radius: 28px;
  background: var(--mist);
}
.panel :deep(.cf) {
  font-size: 19px;
}
.panel :deep(.cf-title) {
  font-size: 40px;
  font-weight: 400;
}
.panel :deep(.cf-label) {
  font-size: 18px;
}
.panel :deep(.cf-hint) {
  font-size: 17px;
}
.note {
  grid-area: 3 / 2;
  max-width: 36em;
  margin-top: 24px;
  padding-inline: clamp(28px, 3.6vw, 56px);
  color: #b4c8bf;
  font-size: 17px;
}

/* ── Tablets ── */
@media (max-width: 1100px) {
  .lawyer-name {
    margin-top: 48px;
  }
  .contact {
    grid-template: none / minmax(0, 1fr) minmax(0, 1fr);
    column-gap: 32px;
  }
  .contact-info {
    padding-left: 0;
  }
  .ball-box {
    grid-area: 1 / 2;
    justify-self: end;
    width: min(92%, 340px);
    margin: 40px 0 0;
  }
  .panel {
    grid-area: 2 / 1 / 3 / -1;
    margin-top: 56px;
  }
  .note {
    grid-area: 3 / 1 / 4 / -1;
  }
}

/* ── Phones ── */
@media (max-width: 767.98px) {
  .p7 {
    --m: 20px;
    --thread-width: 2.5px;
    font-size: 19px;
  }
  .hero {
    display: block;
    min-height: 0;
    padding-block: 12px 56px;
  }
  .say {
    font-size: min(22vw, 132px);
  }
  .mess {
    aspect-ratio: 1.56;
    margin: 24px 6px 18px 0;
  }
  .lead {
    max-width: none;
    padding-right: 18px;
  }
  .lead h1 {
    font-size: 23px;
  }
  .sentence {
    line-height: 1.66;
  }
  .steps .h2 {
    padding-left: 96px;
  }
  .steps-list {
    grid-template-columns: minmax(0, 1fr);
    gap: 0;
    margin-top: 36px;
  }
  .step {
    display: grid;
    grid-template-columns: 76px minmax(0, 1fr);
    column-gap: 20px;
  }
  .step + .step {
    margin-top: 28px;
  }
  .stage {
    height: 100%;
    min-height: 136px;
  }
  .step h3 {
    margin-top: 0;
    font-size: min(9.4vw, 44px);
  }
  .lawyer {
    display: block;
    padding-top: 128px;
  }
  .lawyer-text {
    padding: 0 28px 24px 0;
  }
  .lawyer-name {
    margin-top: 28px;
  }
  .photo {
    width: 88%;
    margin: 0 auto -18%;
  }
  .urgent-tel {
    font-size: min(12.8vw, 84px); /* the number fills the line */
  }
  .contact {
    display: block;
    padding-bottom: 48px;
  }
  .ball-box {
    width: 250px;
    margin: 56px auto 0;
  }
  .panel {
    margin: 48px -12px 0;
    padding: 28px 20px 32px;
    border-radius: 22px;
  }
  .note {
    margin-bottom: 48px; /* room for the up button below the form */
    padding-inline: 8px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .btn {
    transition: none;
  }
}
</style>
