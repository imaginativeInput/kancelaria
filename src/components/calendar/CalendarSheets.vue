<!--
  A tear-off calendar, as large as its box: two giant digits, left and right, with the middle left
  free for a figure standing in front. When `date` moves on, the sheets in between are torn off and
  fall; when it goes back, they return. It opens on the sheet of the day before and tears it off.
  Sundays and holidays are red sheets, as in a paper calendar.

    <CalendarSheets :date="date" @show="…" />

  `show` gives the date of the sheet that comes to light, when it does: whatever lies on the
  calendar can change its colour then.

  The page sets, as CSS custom properties:
    --digit, --word             font size of the digits and of the words above them; together they
                                take --digit * 0.815 + --word * 1.55 of the height
    --gap                       the free middle
    --sheet, --number           a working day
    --red-sheet, --red-number   a Sunday or a holiday
    --word-ink, --binding, --stub
  Decoration for the eye: hidden from screen readers, so the page must say the date in words.
-->
<script setup>
import { onMounted, shallowRef, watch } from 'vue';
import { addDays, daysBetween, isRedDay, monthYear, weekday } from './dates';

const props = defineProps({ date: { type: Date, required: true } });
const emit = defineEmits(['show']);

const MOST = 9; // sheets in the air at once; a longer way skips days

const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const leaf = (date, more) => ({ key: +date, date, red: isRedDay(date), digits: String(date.getDate()).padStart(2, '0'), ...more });

const leaves = shallowRef([leaf(still() ? props.date : addDays(props.date, -1))]);
let shown = leaves.value[0].date; // the sheet that is, or will be, on top

function turn(to, wait = 0) {
  const days = daysBetween(shown, to);
  if (!days) return;
  if (still()) {
    leaves.value = [leaf(to)];
    emit('show', to);
  } else {
    const steps = Math.min(Math.abs(days), MOST);
    const way = Array.from({ length: steps + 1 }, (_, i) => addDays(shown, Math.round((days * i) / steps)));
    leaves.value = way.map((date, i) =>
      days > 0
        ? leaf(date, { z: steps - i, move: i < steps ? 'off' : '', i, wait, last: i === steps - 1 }) // torn off, top one first
        : leaf(date, { z: i, move: i > 0 ? 'on' : '', i: i - 1, wait, last: i === steps }), // put back, one over the other
    );
  }
  shown = to;
}
function start(sheet) {
  if (sheet.last && sheet.move === 'off') emit('show', shown);
}
function end(sheet) {
  if (!sheet.last) return;
  if (sheet.move === 'on') emit('show', shown);
  leaves.value = [leaf(shown)];
}

onMounted(() => {
  emit('show', shown);
  turn(props.date, 0.7);
});
watch(() => +props.date, () => turn(props.date));
</script>

<template>
  <div class="sheets" aria-hidden="true">
    <div v-for="sheet in leaves" :key="sheet.key" class="sheet" :class="[{ 'sheet--red': sheet.red }, sheet.move && `sheet--${sheet.move}`]" :style="{ zIndex: sheet.z, '--i': sheet.i, '--wait': `${sheet.wait ?? 0}s` }" @animationstart.self="start(sheet)" @animationend.self="end(sheet)">
      <div class="sheet-half sheet-half--left"><span class="sheet-word">{{ weekday(sheet.date) }}</span><span class="sheet-digit">{{ sheet.digits[0] }}</span></div>
      <div class="sheet-half sheet-half--right"><span class="sheet-word">{{ monthYear(sheet.date) }}</span><span class="sheet-digit">{{ sheet.digits[1] }}</span></div>
    </div>
    <span class="sheets-stub"></span>
  </div>
</template>

<style scoped>
.sheets {
  position: absolute;
  inset: 0;
  overflow: hidden;
  isolation: isolate;
}
.sheet {
  position: absolute;
  inset: 0;
  background: var(--sheet);
  color: var(--number);
}
.sheet--red {
  background: var(--red-sheet);
  color: var(--red-number);
}
/* The digits stand on the lower edge, a little sunk, each with its word above. */
.sheet-half {
  position: absolute;
  bottom: 0;
  display: flex;
  flex-direction: column;
}
.sheet-half--left {
  right: calc(50% + var(--gap) / 2);
}
.sheet-half--right {
  left: calc(50% + var(--gap) / 2);
  align-items: flex-end;
}
.sheet-digit {
  margin-bottom: -0.02em;
  font-size: var(--digit);
  font-weight: 900;
  line-height: 0.77;
}
.sheet-word {
  /* in line with the digit, which has air at its sides, and clear of 1 and 5, which are taller */
  margin: 0 calc(var(--digit) * 0.03) calc(var(--digit) * 0.045 + 0.35em);
  color: var(--word-ink);
  font-size: var(--word);
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: -0.02em;
  white-space: nowrap;
}
.sheet--red .sheet-word {
  color: inherit;
}

/* What is left of the sheets of the days gone by, under the binding. */
.sheets-stub {
  position: absolute;
  inset: 0 0 auto;
  z-index: 20;
  height: 16px;
  border-top: 6px solid var(--binding);
  background: var(--stub);
  clip-path: polygon(0 0, 100% 0, 100% 78%, 97.6% 92%, 95.1% 74%, 92.8% 86%, 90.2% 70%, 87.7% 95%, 84.9% 80%, 82.6% 88%, 79.8% 72%, 77.1% 90%, 74.7% 76%, 71.8% 98%, 69.4% 82%, 66.5% 74%, 63.9% 92%, 61.2% 78%, 58.8% 86%, 55.9% 70%, 53.4% 94%, 50.7% 80%, 48.1% 90%, 45.3% 72%, 42.9% 88%, 40.1% 78%, 37.4% 98%, 34.9% 76%, 32.2% 86%, 29.6% 70%, 26.8% 92%, 24.3% 80%, 21.5% 74%, 18.9% 96%, 16.2% 82%, 13.7% 90%, 10.9% 72%, 8.3% 88%, 5.6% 76%, 2.9% 94%, 0 80%);
}

.sheet--off,
.sheet--on {
  box-shadow: 0 0 60px rgb(23 17 13 / 0.35);
}
.sheet--off {
  animation: sheet-off 0.62s cubic-bezier(0.55, 0.02, 0.85, 0.5) calc(var(--wait) + var(--i) * 70ms) both;
  transform-origin: 0 0;
}
.sheet--off:nth-child(even) {
  transform-origin: 100% 0;
  --lean: -1;
}
.sheet--on {
  animation: sheet-on 0.5s cubic-bezier(0.15, 0.5, 0.35, 1) calc(var(--wait) + var(--i) * 60ms) both;
}
/* It gives way at one corner first, then it falls. */
@keyframes sheet-off {
  22% {
    transform: rotate(calc(var(--lean, 1) * 2.2deg)) translateY(1.5%);
  }
  100% {
    transform: rotate(calc(var(--lean, 1) * 7deg)) translateY(125%);
  }
}
@keyframes sheet-on {
  from {
    transform: translateY(105%) rotate(-3deg);
  }
}
</style>
