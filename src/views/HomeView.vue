<template>
  <div class="home">
    <main class="home__inner">
      <p class="home__eyebrow">Kancelaria Adwokacka Jakub Pyszyński</p>
      <h1 class="home__title">Przykłady strony głównej</h1>
      <p class="home__lead">Wybierz przykład, aby zobaczyć projekt. Każdy działa na szerokim ekranie i&nbsp;na telefonie.</p>

      <nav class="home__grid" aria-label="Przykłady">
        <RouterLink v-for="ex in examples" :key="ex.n" :to="`/przyklad-${ex.n}`" class="home__btn">
          Przykład {{ ex.n }}
        </RouterLink>
      </nav>
    </main>
  </div>
</template>

<script setup>
import { examples } from '../router';
</script>

<style>
.home {
  min-height: 100vh;
  min-height: 100dvh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 48px 20px;
  box-sizing: border-box;
  background: #EDECE8;
  color: #141210;
  font-family: ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
}

.home__inner {
  width: 100%;
  max-width: 1120px;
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

.home__grid {
  margin-top: 48px;
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 16px;
}

.home__btn {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 72px;
  padding: 0 20px;
  border: 1px solid #141210;
  background: #141210;
  color: #EDECE8;
  font-size: 17px;
  font-weight: 500;
  text-decoration: none;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.home__btn:hover {
  background: transparent;
  color: #141210;
}

.home__btn:focus-visible {
  outline: 2px solid #141210;
  outline-offset: 4px;
}

@media (max-width: 1040px) {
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

  .home__grid {
    margin-top: 32px;
    grid-template-columns: minmax(0, 1fr);
    gap: 12px;
  }

  .home__btn {
    min-height: 60px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .home__btn {
    transition: none;
  }
}
</style>
