<!--
  Przykład 10 · Kalendarz

  "Prawo liczy dni." The page is a tear-off calendar that shows today, and he stands in front of it.
  Whoever got a letter from a court picks it, and the sheets are torn off down to the last day of
  the deadline. At the end the calendar binds him as well: "Ja też mam termin", the day by which he
  answers. How days are counted: components/calendar/dates.js.

  One typeface, Besley, a Clarendon: the fat digits of old wall calendars.

  Colours, 60 / 30 / 10: calendar paper, ink, the red of Sundays. On a Sunday or a holiday the whole
  sheet is red.
  One markup for all widths; only the header differs (phone or desktop).
-->
<script setup>
import { computed, onBeforeUnmount, onMounted, ref, shallowRef, watch } from 'vue';
import '../assets/h10/fonts/fonts.css';
import CalendarSheets from '../components/calendar/CalendarSheets.vue';
import { addDays, addWorkingDays, dayMonth, daysBetween, deadline, fromInput, isRedDay, toInput, today, weekday, weekdayOn, weekdayUntil } from '../components/calendar/dates';
import ContactForm from '../components/contact/ContactForm.vue';
import { SiteNavDesktop, SiteNavMobile } from '../components/nav';
import { ADDRESS, CTA, EMAIL, PHONE } from '../components/nav/content';
import { useBodyBackground } from '../composables/useBodyBackground';
import { useIsMobile } from '../composables/useIsMobile';

const isMobile = useIsMobile();
useBodyBackground(isMobile, { desktop: '#F1D795', mobile: '#F1D795' });
// Sections the menu links to: ids of <section>s on this page (see components/nav/content.js).
const NAV_SECTIONS = ['kancelaria', 'przebieg', 'kontakt'];

// Letters with a deadline. Terms and rules checked against the unified texts of the codes of
// November and December 2026; check them again when the codes change.
const LETTERS = [
  {
    name: 'Nakaz zapłaty',
    term: { weeks: 2 },
    act: 'Sprzeciw trzeba wnieść',
    rule: 'Dwa tygodnie od doręczenia, w\u00a0postępowaniu nakazowym miesiąc (art.\u00a0480² §\u00a02 k.p.c.).',
  },
  {
    name: 'Wyrok nakazowy',
    term: { days: 7 },
    act: 'Sprzeciw trzeba wnieść',
    rule: 'Siedem dni od doręczenia (art.\u00a0506 §\u00a01 k.p.k.).',
  },
  {
    name: 'Wiadomość o\u00a0spadku',
    term: { months: 6 },
    act: 'Spadek można odrzucić',
    rule: 'Sześć miesięcy od dnia, w\u00a0którym spadkobierca dowiedział się, że dziedziczy (art.\u00a01015 §\u00a01 k.c.).',
  },
];

const now = ref(today());
const letter = shallowRef(null);
const received = ref(toInput(now.value)); // what the field says
const from = shallowRef(now.value); // the last whole date it said: while a year is typed, it passes through 0002 and 0202
watch(received, (value) => {
  const typed = fromInput(value);
  if (typed?.getFullYear() >= 2000) from.value = typed;
});

const result = computed(() => (letter.value ? deadline(from.value, letter.value.term) : null));
const shown = computed(() => result.value?.date ?? now.value);
const seen = shallowRef(now.value); // the sheet behind the header at this moment

function pick(choice) {
  letter.value = letter.value === choice ? null : choice;
}

const date = (d) => `${dayMonth(d)}${d.getFullYear() === now.value.getFullYear() ? '' : ` ${d.getFullYear()}`}`;
function daysLeft(count) {
  if (count < 0) return 'Po terminie.';
  if (count === 0) return 'Ostatni dzień.';
  if (count === 1) return 'Został 1\u00a0dzień.';
  const few = count % 10 >= 2 && count % 10 <= 4 && !(count % 100 >= 12 && count % 100 <= 14);
  return `${few ? 'Zostały' : 'Zostało'} ${count}\u00a0dni.`;
}
const left = computed(() => (result.value ? daysBetween(now.value, result.value.date) : null));
const say = computed(() => (result.value ? daysLeft(left.value) : 'Prawo liczy\u00a0dni.'));
const answer = computed(() => {
  if (!result.value) return '';
  const { counted, date: last } = result.value;
  if (left.value < 0) return `Ostatni dzień wypadł ${weekdayOn(last)}, ${date(last)}. Są wyjątki, proszę dzwonić.`;
  if (left.value === 0) return `${letter.value.act} jeszcze dzisiaj.`;
  const moved = +last === +counted ? '' : ` Termin przesunął się z\u00a0${{ 0: 'niedzieli', 6: 'soboty' }[counted.getDay()] ?? 'dnia wolnego'}.`;
  return `${letter.value.act} do ${weekdayUntil(last)}, ${date(last)}.${moved}`;
});

// The sentence with the fields of law; every second piece is circled.
const SENTENCE = ['Zajmuję się prawem ', 'karnym', ', ', 'cywilnym', ', ', 'spadkowym', ' i\u00a0', 'rodzinnym', ' oraz sprawami dotyczącymi ', 'nieruchomości', '.'];
// Two strokes of a red pen around a word, in a box of 200 x 100 that stretches with the word.
const PEN = ['M38 14C84 1 158 3 184 26C208 52 176 88 108 96C46 102 2 82 4 50C6 22 62 4 132 9', 'M168 12C118 -1 40 4 14 30C-10 58 28 92 96 97C156 100 200 80 197 48C194 20 140 6 70 10'];

const STEPS = [
  ['Data.', 'Sprawdzam, od\u00a0kiedy biegnie termin.'],
  ['Plan.', 'Ustalamy, co robimy i\u00a0ile to kosztuje.'],
  ['Pismo.', 'Składam je, zanim termin minie.'],
];

// His own deadline: two working days. This week and the next, from Monday.
const reply = computed(() => addWorkingDays(now.value, 2));
const weeks = computed(() => {
  const monday = addDays(now.value, -((now.value.getDay() + 6) % 7));
  return Array.from({ length: 14 }, (_, i) => {
    const d = addDays(monday, i);
    return { key: +d, number: d.getDate(), red: isRedDay(d), past: d < now.value, today: +d === +now.value, reply: +d === +reply.value };
  });
});

// A page left open over midnight tears off its sheet when someone comes back to it.
function refresh() {
  if (!document.hidden && +today() !== +now.value) now.value = today();
}
onMounted(() => document.addEventListener('visibilitychange', refresh));
onBeforeUnmount(() => document.removeEventListener('visibilitychange', refresh));
</script>

<template>
  <div class="p10">
    <div class="top" :class="{ 'top--red': isRedDay(seen) }">
      <SiteNavMobile v-if="isMobile" theme="p10" :sections="NAV_SECTIONS" />
      <SiteNavDesktop v-else theme="p10" :sections="NAV_SECTIONS" />
    </div>

    <main>
      <section class="hero">
        <div class="pad">
          <CalendarSheets :date="shown" @show="seen = $event" />
          <img class="portrait" src="../assets/team/jakub-smooth.webp" width="1110" height="1898" alt="Adwokat Jakub Pyszyński w todze z zielonym żabotem przed kalendarzem" fetchpriority="high" />
        </div>
        <div class="desk">
          <div class="words" aria-live="polite">
            <p class="say">{{ say }}</p>
            <p v-if="result" class="answer">{{ answer }} <span class="rule">{{ letter.rule }} Wynik&nbsp;jest&nbsp;orientacyjny.</span></p>
          </div>
          <div class="lead" :class="{ sr: result }">
            <h1>Kancelaria Adwokacka Piaseczno</h1>
            <p><span class="sr">Dzisiaj jest {{ weekday(now) }}, {{ dayMonth(now) }} {{ now.getFullYear() }}. </span>Pomagam osobom prywatnym i&nbsp;małym firmom. W&nbsp;kancelarii lub online.</p>
          </div>
          <div class="tool" role="group" aria-labelledby="p10-tool">
            <p id="p10-tool" class="ask">Co przyszło?</p>
            <p class="hint">Kalendarz pokaże ostatni dzień.</p>
            <div class="letters">
              <button v-for="choice in LETTERS" :key="choice.name" type="button" class="letter" :aria-pressed="letter === choice" @click="pick(choice)">{{ choice.name }}<svg v-if="letter === choice" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 2l10 10M12 2L2 12" /></svg></button>
            </div>
            <label class="when" :class="{ 'when--on': letter }"><span class="ask">Kiedy?</span><input v-model="received" type="date" :max="toInput(now)" /></label>
          </div>
          <div class="act">
            <a class="btn" :href="CTA.href">{{ CTA.label }}</a>
            <a class="tel" :href="PHONE.href">{{ PHONE.label }}</a>
          </div>
        </div>
      </section>

      <section id="kancelaria" class="about" aria-label="Kancelaria">
        <p class="sentence"><template v-for="(piece, i) in SENTENCE" :key="i"><span v-if="i % 2" class="circled">{{ piece }}<svg viewBox="0 0 200 100" preserveAspectRatio="none" aria-hidden="true"><path :d="PEN[((i - 1) / 2) % 2]" /></svg></span><template v-else>{{ piece }}</template></template></p>
      </section>

      <section id="przebieg" class="steps" aria-labelledby="p10-steps">
        <h2 id="p10-steps" class="h2">Jak pracuję</h2>
        <ol>
          <li v-for="[word, text] in STEPS" :key="word">
            <h3>{{ word }}</h3>
            <p>{{ text }}</p>
          </li>
        </ol>
      </section>

      <section class="urgent" aria-labelledby="p10-urgent">
        <p class="hours" aria-hidden="true">48</p>
        <div>
          <h2 id="p10-urgent">Po zatrzymaniu prawo&nbsp;liczy godziny.</h2>
          <p class="limit">Najwyżej 48, potem sąd albo wolność. Proszę dzwonić.</p>
          <p class="number"><a :href="PHONE.href">{{ PHONE.label }}</a></p>
        </div>
      </section>

      <section id="kontakt" class="contact" aria-labelledby="p10-contact">
        <div class="contact-info">
          <h2 id="p10-contact" class="h2">Ja też mam termin.</h2>
          <p class="promise">Odpowiadam w&nbsp;ciągu dwóch dni roboczych. Na&nbsp;zgłoszenie z&nbsp;dzisiaj najpóźniej {{ weekdayOn(reply) }}, {{ dayMonth(reply) }}.</p>
          <div class="weeks" aria-hidden="true">
            <span v-for="name in ['pn', 'wt', 'śr', 'cz', 'pt', 'sb', 'nd']" :key="name" class="weeks-name">{{ name }}</span>
            <span v-for="d in weeks" :key="d.key" class="weeks-day" :class="{ red: d.red, past: d.past, today: d.today }">{{ d.number }}<svg v-if="d.reply" viewBox="0 0 200 100" preserveAspectRatio="none"><path :d="PEN[0]" /></svg></span>
          </div>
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
.p10 {
  --paper: #f1d795; /* calendar paper */
  --ink: #17110d;
  --red: #b5261a; /* Sundays and holidays */
  --quiet: #5b4628; /* ink on paper, for secondary text */
  --m: 72px; /* side margin, the same as in the header */
  position: relative;
  overflow-x: clip;
  background: var(--paper);
  color: var(--ink);
  font-family: Besley, Georgia, 'Times New Roman', serif;
  font-size: 18px;
  line-height: 1.5;
}
.p10 *,
.p10 *::before {
  box-sizing: border-box;
}
/* resets without weight, so that any class below outranks them */
:where(.p10 :is(h1, h2, h3, p, ol, li, address)) {
  margin: 0;
  padding: 0;
  font-style: normal;
  font-weight: 400;
  list-style: none;
}
:where(.p10 a) {
  color: inherit;
}
.p10 :focus-visible {
  outline: 3px solid var(--ink);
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
  inset: 8px 0 auto; /* below the binding of the calendar */
  z-index: 3;
}
.top--red {
  --p10-ink: var(--paper);
  --p10-muted: var(--paper);
  --p10-sheet: var(--red);
}
.h2 {
  font-size: clamp(40px, 5.6vw, 96px);
  font-weight: 700;
  line-height: 1.02;
  letter-spacing: -0.045em;
  text-wrap: balance;
}

/* ── Opening: the calendar, he in front of it, the dark desk below ── */
.hero {
  --sheet: var(--paper);
  --number: var(--red);
  --red-sheet: var(--red);
  --red-number: var(--paper);
  --word-ink: var(--ink);
  --binding: var(--ink);
  --stub: #d9b765;
  --head: 122px; /* room for the header */
  --tool: clamp(320px, 28vw, 400px);
  --slogan: min((100vw - 2 * var(--m) - 80px - var(--tool)) / 7.85, 128px); /* one line beside the tool */
  --desk: calc(272px + var(--slogan)); /* its height; an answer that takes more makes the page longer, not him smaller */
  display: grid;
  grid-template-rows: max(400px, min(100svh, 1120px) - var(--desk)) auto;
}
.pad {
  position: relative;
  overflow: hidden;
  container-type: size;
}
.pad > :deep(.sheets) {
  --word: clamp(20px, 2.1cqw, 32px);
  --digit: min((100cqh - var(--head) - var(--word) * 1.55) / 0.815, 33cqw);
  --gap: calc((100cqh - var(--head)) * 0.735);
}
.portrait {
  position: absolute;
  z-index: 1;
  top: var(--head);
  left: 50%;
  width: calc(100cqh - var(--head));
  height: auto;
  translate: -49.4% 0;
}
.desk {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template: auto auto 1fr / minmax(0, 1fr) var(--tool);
  column-gap: 64px;
  min-height: var(--desk);
  margin-top: -1px;
  padding: 40px var(--m) 40px;
  background: var(--ink);
  color: var(--paper);
}
.desk :focus-visible {
  outline-color: var(--paper);
}
.say {
  font-size: var(--slogan);
  font-weight: 700;
  line-height: 1;
  letter-spacing: -0.055em;
}
.lead,
.answer {
  max-width: 40em;
  margin-top: 16px;
}
.lead h1 {
  font-size: 20px;
  font-weight: 700;
}
.answer {
  font-size: 20px;
}
.rule {
  display: block;
  margin-top: 4px;
  opacity: 0.8;
  font-size: 15px;
}
.act {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 28px;
  margin-top: 24px;
}
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 58px;
  padding: 0 30px;
  background: var(--red);
  color: #fff3d6;
  font-weight: 700;
  text-decoration: none;
  transition: background-color 0.2s ease, color 0.2s ease;
}
.btn:hover {
  background: var(--paper);
  color: var(--ink);
}
.tel {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  font-size: 19px;
  font-weight: 700;
  text-decoration-thickness: 1px;
  text-underline-offset: 7px;
}
.tool {
  grid-area: 1 / 2 / 4;
}
.ask {
  font-size: 22px;
  font-weight: 700;
  line-height: 1.3;
}
.hint {
  font-size: 16px;
}
.letters {
  display: grid;
  gap: 8px;
  margin-top: 14px;
}
.letter,
.when input {
  min-height: 50px;
  padding: 8px 18px;
  border: 1px solid color-mix(in srgb, var(--paper) 55%, transparent);
  border-radius: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
}
.letter {
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease;
}
.letter:hover {
  border-color: var(--paper);
}
.letter[aria-pressed='true'] {
  border-color: var(--paper);
  background: var(--paper);
  color: var(--ink);
  font-weight: 700;
}
.letter svg {
  flex: none;
  width: 14px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
}
.when {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  margin-top: 8px;
  visibility: hidden;
}
.when--on {
  visibility: visible;
}
.when input {
  color-scheme: dark;
}

/* ── What he does ── */
.about {
  padding: clamp(88px, 9.4vw, 156px) var(--m);
}
.sentence {
  max-width: 21em;
  font-size: clamp(29px, 4.3vw, 74px);
  font-weight: 500;
  line-height: 1.52;
  letter-spacing: -0.035em;
}
.circled {
  position: relative;
  white-space: nowrap;
}
.circled svg,
.weeks-day svg {
  position: absolute;
  inset: 0 -0.24em -0.06em;
  width: calc(100% + 0.48em);
  height: calc(100% + 0.06em);
  overflow: visible;
  pointer-events: none;
}
.circled path,
.weeks-day path {
  fill: none;
  stroke: var(--red);
  stroke-width: clamp(2px, 0.24vw, 4px);
  stroke-linecap: round;
  vector-effect: non-scaling-stroke;
}

/* ── How he works: three sheets ── */
.steps {
  padding: clamp(88px, 9vw, 150px) var(--m) clamp(96px, 10vw, 168px);
  background: var(--ink);
  color: var(--paper);
}
.steps ol {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;
  margin-top: clamp(48px, 5vw, 84px);
}
.steps li {
  padding: clamp(64px, 7.4vw, 124px) clamp(20px, 2.2vw, 36px) clamp(28px, 2.8vw, 44px);
  background: var(--paper);
  color: var(--ink);
  /* torn off along the top */
  clip-path: polygon(0 9px, 4% 3px, 9% 11px, 15% 5px, 21% 12px, 28% 2px, 34% 9px, 41% 4px, 47% 12px, 54% 6px, 60% 10px, 67% 2px, 73% 11px, 80% 5px, 86% 12px, 92% 3px, 96% 9px, 100% 5px, 100% 100%, 0 100%);
}
.steps li h3 {
  color: var(--red);
  font-size: clamp(52px, 6.5vw, 118px);
  font-weight: 900;
  line-height: 1;
  letter-spacing: -0.055em;
}
.steps li p {
  margin-top: 18px;
  font-size: clamp(18px, 1.45vw, 23px);
  text-wrap: balance;
}

/* ── Urgent: a red sheet that counts hours ── */
.urgent {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: center;
  column-gap: clamp(40px, 5vw, 88px);
  overflow: hidden;
  padding: clamp(72px, 7.4vw, 124px) var(--m) 0;
  background: var(--red);
  color: var(--paper);
}
.urgent :focus-visible {
  outline-color: var(--paper);
}
.urgent > div {
  padding-bottom: clamp(72px, 7.4vw, 124px);
}
.urgent h2 {
  font-size: clamp(33px, 3.9vw, 72px);
  font-weight: 700;
  line-height: 1.06;
  letter-spacing: -0.045em;
}
.hours {
  align-self: end;
  margin: 0 0 -0.02em -0.02em;
  font-size: min(32vw, 640px);
  font-weight: 900;
  line-height: 0.77;
}
.limit {
  margin-top: 18px;
  font-size: clamp(18px, 1.45vw, 25px);
}
.number {
  margin-top: clamp(20px, 2.2vw, 40px);
  font-size: clamp(30px, 4.9vw, 92px);
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.045em;
  white-space: nowrap;
}
.number a {
  text-decoration-thickness: 0.05em;
  text-underline-offset: 0.14em;
}
.number a:hover {
  text-decoration-thickness: 0.09em;
}

/* ── Contact ── */
.contact {
  display: grid;
  grid-template-columns: minmax(0, 6fr) minmax(0, 6fr);
  column-gap: 96px;
  padding: clamp(88px, 9vw, 148px) var(--m) 96px;
}
.promise {
  max-width: 24em;
  margin-top: 24px;
  font-size: 20px;
}
.weeks {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  max-width: 520px;
  margin-top: 32px;
  text-align: center;
}
.weeks-name {
  padding-bottom: 6px;
  color: var(--quiet);
  font-size: 15px;
}
.weeks-day {
  position: relative;
  display: grid;
  place-items: center;
  aspect-ratio: 1.12;
  font-size: clamp(21px, 2.2vw, 32px);
  font-weight: 700;
  letter-spacing: -0.03em;
}
.weeks-day.red {
  color: var(--red);
}
.weeks-day.past {
  opacity: 0.55;
}
.weeks-day.today {
  background: var(--ink);
  color: var(--paper);
}
.weeks-day.today.red {
  background: var(--red);
  color: var(--paper);
}
.weeks-day svg {
  inset: 6% 2%;
  width: 96%;
  height: 88%;
}
.contact address {
  display: grid;
  gap: 20px;
  margin-top: 44px;
}
.contact a {
  text-decoration-thickness: 1px;
  text-underline-offset: 6px;
}
.contact .big {
  font-size: clamp(18px, 1.5vw, 23px);
  font-weight: 700;
  overflow-wrap: anywhere;
}
.note {
  max-width: 28em;
  margin-top: 40px;
  color: var(--quiet);
  font-size: 16px;
}
.contact-form {
  --cf-ink: var(--ink);
  --cf-on-ink: var(--paper);
  --cf-muted: var(--quiet);
  --cf-line: #7d6332;
  --cf-field: #f9ebc6;
  --cf-accent: var(--red);
  --cf-accent-ink: #fff3d6;
  --cf-accent-hover: #961e14;
  --cf-focus: var(--ink);
}
.contact-form :deep(.cf-title) {
  font-size: 32px;
  font-weight: 700;
  letter-spacing: -0.03em;
}

/* ── Up to 1100 px ── */
@media (max-width: 1100px) {
  .hero {
    --slogan: 9.4vw;
    grid-template-rows: clamp(430px, 62vw, 640px) auto;
  }
  .pad > :deep(.sheets) {
    --digit: 36cqw;
  }
  .desk {
    grid-template: none / minmax(0, 1fr);
    min-height: 0;
  }
  .tool {
    grid-area: auto;
    margin-top: 32px;
  }
  .letters {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .when {
    display: none;
    justify-content: flex-start;
    margin-top: 14px;
  }
  .when--on {
    display: flex;
  }
  .contact {
    grid-template-columns: minmax(0, 1fr);
    row-gap: 80px;
  }
}

/* ── Phones: the digits side by side, he below them ── */
@media (max-width: 767.98px) {
  .p10 {
    --m: 20px;
    font-size: 17px;
  }
  .hero {
    --head: 140px;
    --slogan: 15.4vw; /* two lines */
    grid-template-rows: 136vw auto;
  }
  .pad > :deep(.sheets) {
    --word: 20px;
    --digit: calc((100cqw - 2 * var(--m)) / 1.38);
  }
  .pad :deep(.sheet-half) {
    top: var(--head);
  }
  .pad :deep(.sheet-half--left) {
    right: auto;
    left: var(--m);
    margin-left: calc(var(--digit) * -0.02);
  }
  .pad :deep(.sheet-half--right) {
    right: var(--m);
    left: auto;
    margin-right: calc(var(--digit) * -0.03);
  }
  .portrait {
    top: calc(var(--head) + 40px + 32cqw);
    width: 84cqw;
  }
  .desk {
    padding-block: 32px 48px;
  }
  .letters {
    grid-template-columns: minmax(0, 1fr);
  }
  .steps ol {
    grid-template-columns: minmax(0, 1fr);
    gap: 14px;
  }
  .steps li {
    padding-top: 48px;
  }
  .urgent {
    grid-template-columns: minmax(0, 1fr);
  }
  .hours {
    margin-bottom: 32px;
    font-size: calc((100vw - 2 * var(--m)) / 1.27);
  }
  .contact {
    padding-bottom: 96px; /* room for the up button below the form */
  }
}
@media (prefers-reduced-motion: reduce) {
  .btn,
  .letter {
    transition: none;
  }
}
</style>
