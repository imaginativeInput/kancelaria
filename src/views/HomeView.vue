<template>
  <div class="home">
    <main class="home__inner">
      <p class="home__eyebrow">Kancelaria Adwokacka Jakub Pyszyński</p>
      <h1 class="home__title">Przykłady strony głównej</h1>
      <p class="home__lead">Wybierz przykład, aby zobaczyć projekt. Każdy działa na szerokim ekranie i&nbsp;na telefonie.</p>

      <nav aria-label="Przykłady">
        <div class="home__posters">
          <RouterLink v-for="{ n, name, colors, photo } in posters" :key="n" :to="`/przyklad-${n}`" class="home__poster">
            <span class="home__scene" :class="`home__scene--${n}`">
              <ThreadLine v-if="n === '7'" :build="thread" :seconds="2.4" />
              <span v-if="n === '10'" class="home__date" :class="{ 'home__date--red': isRedDay(date) }" aria-hidden="true"><span v-for="(digit, i) in digits" :key="i">{{ digit }}</span></span>
              <span v-if="n === '11'" class="home__letters" aria-hidden="true"><span v-for="(letter, i) in 'słowo'" :key="i">{{ letter }}</span></span>
              <span v-if="n === '12'" class="home__door" :style="{ '--clouds': `url(${clouds})` }"></span>
              <GuillocheWheel v-if="n === '13'" class="home__wheel" color="#B5761B" :line="0.7" :spokes="12" :twists="2" :turn="15" :swell="0.042" />
              <EngravedPortrait v-if="n === '13'" class="home__figure" ink="#2A1233" foil="#E2A63F" label="" aria-hidden="true" />
              <img v-else class="home__figure" :src="photo" width="1110" height="1898" alt="" />
              <span v-if="n === '9'" class="home__figure home__print" :style="{ maskImage: `url(${robe})` }"></span>
              <span v-if="n === '9'" class="home__lens" aria-hidden="true"><mark>druk</mark></span>
              <span v-if="n === '11'" class="home__sign"><InkDrawing name="cross" /></span>
            </span>
            <!-- the colours of the design, in the proportions it uses them: 60, 30, 10 -->
            <span class="home__colors" aria-hidden="true"><span v-for="color in colors" :key="color" :style="{ background: color }"></span></span>
            <span class="home__name">Przykład {{ n }}</span>
            <span class="home__theme">{{ name }}</span>
          </RouterLink>
        </div>

        <h2 class="home__subtitle">Wcześniejsze</h2>
        <div class="home__grid">
          <RouterLink v-for="ex in earlier" :key="ex.n" :to="`/przyklad-${ex.n}`" class="home__btn">
            Przykład {{ ex.n }}
          </RouterLink>
        </div>
      </nav>
    </main>
  </div>
</template>

<script setup>
import '../assets/h9/fonts/fonts.css';
import robe from '../assets/h9/toga-maska.webp';
import '../assets/h10/fonts/fonts.css';
import '../assets/h11/fonts/fonts.css';
import clouds from '../assets/h12/chmury.webp';
import jakubNoir from '../assets/team/jakub-noir-smooth.webp';
import jakub from '../assets/team/jakub-smooth.webp';
import { isRedDay, today } from '../components/calendar/dates';
import EngravedPortrait from '../components/engraving/EngravedPortrait.vue';
import GuillocheWheel from '../components/engraving/GuillocheWheel.vue';
import InkDrawing from '../components/ink/InkDrawing.vue';
import ThreadLine from '../components/thread/ThreadLine.vue';
import { FALL, draw, tangle } from '../components/thread/geometry';
import { examples } from '../router';

// Examples shown as a poster; all others are plain buttons below.
const POSTERS = {
  6: { photo: jakubNoir, colors: ['#FFFFFF', '#000000', '#1E7460'] },
  '6b': { photo: jakub, colors: ['#FFFFFF', '#000000', '#1E7460'] },
  7: { photo: jakub, colors: ['#E3EBE6', '#17332C', '#CF4526'] },
  8: { photo: jakub, colors: ['#35505E', '#EEF1EC', '#F0B45C'] },
  9: { photo: jakub, colors: ['#EFD2CB', '#151113', '#E9EE62'] },
  10: { photo: jakub, colors: ['#F1D795', '#17110D', '#B5261A'] },
  11: { photo: jakub, colors: ['#F6F7F6', '#14163A', '#2B3FD0'] },
  12: { photo: jakub, colors: ['#C6DFEC', '#2B1A12', '#DE6B2F'] },
  13: { colors: ['#EAE4EC', '#2A1233', '#E2A63F'] }, // the engraved portrait
};
const posters = examples.filter((ex) => POSTERS[ex.n]).map((ex) => ({ ...ex, ...POSTERS[ex.n] }));
const earlier = examples.filter((ex) => !POSTERS[ex.n]);

// The calendar on the poster of Przykład 10 shows today, like the page.
const date = today();
const digits = String(date.getDate()).padStart(2, '0');

// The thread on the poster of Przykład 7: a tangle that runs out into a line behind him.
function thread({ w, h }) {
  return draw(-6, h * 0.3, 0).along(tangle(w * 0.195, h * 0.245, w * 0.17, h * 0.135, FALL), 170).to(w * 0.6, h * 0.62, 0, 0.5).to(w + 6, h * 0.62, 0);
}
</script>

<style>
.home {
  min-height: 100vh;
  min-height: 100dvh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 64px 20px;
  box-sizing: border-box;
  background: #EDECE8;
  color: #141210;
  font-family: ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
}

.home__inner {
  width: 100%;
  max-width: 1280px;
}

.home__eyebrow {
  margin: 0;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #55524D;
}

.home__title {
  margin: 16px 0 0;
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 64px;
  font-weight: 400;
  line-height: 1.05;
  letter-spacing: -0.02em;
}

.home__lead {
  margin: 20px 0 0;
  max-width: 560px;
  font-size: 18px;
  line-height: 1.6;
  color: #55524D;
}

.home__posters {
  margin-top: 48px;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 48px 24px;
}

.home__poster {
  display: grid;
  grid-template-columns: auto 1fr;
  align-items: baseline;
  column-gap: 10px;
  color: inherit;
  font-size: 18px;
  text-decoration: none;
}

.home__scene {
  position: relative;
  grid-column: 1 / -1;
  display: block;
  aspect-ratio: 4 / 5;
  overflow: hidden;
  container-type: size;
}

.home__figure {
  position: absolute;
  top: 11%;
  left: 50%;
  width: auto;
  height: 115%;
  aspect-ratio: 1110 / 1898;
  transform: translateX(-49%);
  transition: transform 0.4s ease;
}

.home__poster:hover .home__figure {
  transform: translateX(-49%) scale(1.03);
}

.home__scene--6,
.home__scene--6b {
  background: linear-gradient(90deg, #FFFFFF 50%, #000000 50%);
}

.home__scene--7 {
  --thread: #CF4526;
  --thread-width: 2px;
  background: #E3EBE6;
}

.home__scene--8 {
  background: radial-gradient(circle at 30% 60%, #F0B45C 0 calc(34% - 0.5px), transparent 34%) #35505E;
}

.home__scene--9 {
  background: #EFD2CB;
}

/* The small print of the robe, at this size only stripes. */
.home__print {
  background: repeating-linear-gradient(91deg, rgb(239 210 203 / 0.6) 0 1px, transparent 1px 5px);
  mask-size: 100% 100%;
}

.home__lens {
  position: absolute;
  right: 7%;
  bottom: 6%;
  display: grid;
  place-items: center;
  width: 36cqh;
  aspect-ratio: 1;
  border: 3px solid #E9EE62;
  border-radius: 50%;
  background: #151113;
}

.home__lens mark {
  padding: 0 0.12em;
  background: #E9EE62;
  color: #151113;
  font: 12cqh / 1.1 Redaction, Georgia, serif;
  rotate: -62deg;
}

.home__date {
  position: absolute;
  inset: 0;
  display: flex;
  justify-content: space-between;
  padding: 11cqh 4cqw;
  background: #F1D795;
  color: #B5261A;
  font: 900 min(46cqw, 62cqh) / 0.77 Besley, Georgia, serif;
}

.home__date--red {
  background: #B5261A;
  color: #F1D795;
}

.home__scene--11 {
  background: #F6F7F6;
}

/* A word whose letters have come loose. */
.home__letters {
  color: #14163A;
  font: 210 60cqw / 1 'Literata 72', Georgia, serif;
}

.home__letters span {
  position: absolute;
  top: var(--y);
  left: var(--x);
  line-height: 0.5;
  transform: translate(-50%, -50%) rotate(var(--turn));
}

.home__letters span:nth-child(1) { --x: 11%; --y: 53%; --turn: -34deg; }
.home__letters span:nth-child(2) { --x: 20%; --y: 24%; --turn: -17deg; }
.home__letters span:nth-child(3) { --x: 48%; --y: 9%; --turn: 0deg; }
.home__letters span:nth-child(4) { --x: 81%; --y: 22%; --turn: 19deg; }
.home__letters span:nth-child(5) { --x: 93%; --y: 54%; --turn: 0deg; }

/* He stands on the dotted line where a form is signed. */
.home__sign {
  --pen: #2B3FD0;
  position: absolute;
  inset: auto 0 -1px;
  height: 14cqh;
  background: radial-gradient(circle, #14163A 1.3px, transparent 1.7px) 5cqw 0 / 7px 4px repeat-x #F6F7F6;
}

.home__sign svg {
  position: absolute;
  bottom: calc(100% + 1cqh);
  left: 2.5cqw;
  width: 10cqw;
}

.home__scene--12 {
  background: linear-gradient(#2B1A12 86%, #1D100A 86%);
}

/* The light in the doorway and on the floor, and the open door. */
.home__door::before,
.home__door::after {
  content: '';
  position: absolute;
  inset: 0;
}

.home__door::before {
  background: #C6DFEC var(--clouds) 38% 0 / 260% auto repeat-x;
  clip-path: polygon(13% 9%, 72% 9%, 72% 86%, 60% 100%, -40% 100%, 13% 86%);
}

.home__door::after {
  background: #DE6B2F;
  clip-path: polygon(72% 9%, 93% 4%, 93% 96%, 72% 86%);
}

.home__scene--13 {
  background: #EAE4EC;
}

.home__wheel.guilloche {
  position: absolute;
  top: 52%;
  left: 50%;
  width: 134%;
  transform: translate(-50%, -50%);
}

.home__figure.engraved {
  --engraved-paper: #EAE4EC;
  position: absolute;
}

.home__colors {
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: 6fr 3fr 1fr;
  position: relative;
  height: 13px;
  margin: -1px 0 18px; /* over the edge of the scene, which may end between two pixels */
}

.home__name {
  font-weight: 600;
}

.home__theme {
  color: #55524D;
}

.home__poster:hover .home__name {
  text-decoration: underline;
  text-underline-offset: 5px;
}

.home__subtitle {
  margin: 56px 0 0;
  font-size: 18px;
  font-weight: 600;
}

.home__grid {
  margin-top: 16px;
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 16px;
}

.home__btn {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 60px;
  padding: 0 12px;
  border: 1px solid #141210;
  background: transparent;
  color: #141210;
  font-size: 17px;
  font-weight: 500;
  text-decoration: none;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.home__btn:hover {
  background: #141210;
  color: #EDECE8;
}

.home__btn:focus-visible,
.home__poster:focus-visible {
  outline: 2px solid #141210;
  outline-offset: 4px;
}

@media (max-width: 1040px) {
  .home__posters {
    gap: 40px 20px;
  }

  .home__theme {
    grid-column: 1 / -1;
  }

  .home__grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 767.98px) {
  .home {
    align-items: flex-start;
    padding-top: 40px;
  }

  .home__title {
    font-size: 40px;
  }

  .home__lead {
    font-size: 17px;
  }

  .home__posters {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    margin-top: 32px;
    gap: 32px 12px;
  }

  .home__poster {
    font-size: 16px;
  }

  .home__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .home__btn,
  .home__figure {
    transition: none;
  }

  .home__poster:hover .home__figure {
    transform: translateX(-49%);
  }
}
</style>
