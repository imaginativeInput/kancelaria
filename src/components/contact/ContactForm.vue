<!--
  "Zgłoszenie sprawy": the contact form of Przykład 6 to 10. It asks for the same things as the
  forms of the older examples, but shows only what is needed to call back; the date and the other
  parties wait behind "Termin i inne osoby".

  The page sets the look with CSS custom properties on an element around the form:
    --cf-ink, --cf-muted      text; hints
    --cf-line                 field borders
    --cf-field                field background
    --cf-accent, --cf-accent-ink, --cf-accent-hover    the button and ticked choices
    --cf-focus                keyboard focus outline
    --cf-radius, --cf-btn-radius     corners of fields and of the button (default 0)
    --cf-border               border widths of a field (default 1px; "0 0 1px" gives a line only)
    --cf-pad                  side padding inside a field (default 16px)

  This is a preview of designs: nothing is sent, and the form says so after "Wyślij zgłoszenie".
  To go live, send the data in submit() and put the CAPTCHA above the button.
-->
<script setup>
import { nextTick, ref, useId } from 'vue';
import { PHONE } from '../nav/content';

const id = useId();
const MAX = 1000;

const way = ref('tel'); // how to answer: 'tel' or 'email'
const text = ref('');
const parties = ref(['']);
const partyInputs = ref([]);
const done = ref(false);
const status = ref(null);

async function addParty() {
  parties.value.push('');
  await nextTick();
  partyInputs.value.at(-1)?.focus();
}

// Runs only when the browser finds every required field filled in.
async function submit() {
  done.value = true;
  await nextTick();
  status.value?.focus();
}
</script>

<template>
  <form class="cf" :aria-labelledby="`${id}-title`" @submit.prevent="submit">
    <h3 :id="`${id}-title`" class="cf-title">Zgłoszenie sprawy</h3>

    <div class="cf-grid">
      <div class="cf-item">
        <label class="cf-label" :for="`${id}-name`">Imię i nazwisko</label>
        <input :id="`${id}-name`" class="cf-field" type="text" name="name" autocomplete="name" required />
      </div>

      <div class="cf-item">
        <label class="cf-label" :for="`${id}-type`">Rodzaj sprawy</label>
        <div class="cf-select">
          <select :id="`${id}-type`" class="cf-field" name="type" required>
            <option value="">Proszę wybrać</option>
            <option>Sprawy karne</option>
            <option>Sprawy cywilne</option>
            <option>Spadki i nieruchomości</option>
            <option>Sprawy rodzinne</option>
            <option>Inne</option>
          </select>
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6" /></svg>
        </div>
      </div>

      <fieldset class="cf-item">
        <legend class="cf-label">Jak mam odpowiedzieć?</legend>
        <div class="cf-ways">
          <label class="cf-way"><input v-model="way" type="radio" name="way" value="tel" /><span>Telefon</span></label>
          <label class="cf-way"><input v-model="way" type="radio" name="way" value="email" /><span>E-mail</span></label>
        </div>
      </fieldset>

      <div class="cf-item">
        <template v-if="way === 'tel'">
          <label class="cf-label" :for="`${id}-tel`">Numer telefonu</label>
          <input :id="`${id}-tel`" key="tel" class="cf-field" type="tel" name="tel" autocomplete="tel" required />
        </template>
        <template v-else>
          <label class="cf-label" :for="`${id}-email`">Adres e-mail</label>
          <input :id="`${id}-email`" key="email" class="cf-field" type="email" name="email" autocomplete="email" required />
        </template>
      </div>

      <div class="cf-item cf-item--wide">
        <div class="cf-row">
          <label class="cf-label" :for="`${id}-text`">Krótki opis sprawy</label>
          <span class="cf-hint" aria-hidden="true">{{ text.length }} / {{ MAX }}</span>
        </div>
        <textarea :id="`${id}-text`" v-model="text" class="cf-field" name="text" rows="4" :maxlength="MAX" required :aria-describedby="`${id}-text-hint`"></textarea>
        <p :id="`${id}-text-hint`" class="cf-hint">Bez danych o zdrowiu i&nbsp;bez dokumentów. Poproszę o&nbsp;nie później.</p>
      </div>

      <details class="cf-item cf-item--wide cf-more">
        <summary>Termin i&nbsp;inne osoby <span class="cf-hint">(opcjonalnie)</span></summary>
        <div class="cf-grid">
          <fieldset class="cf-item">
            <legend class="cf-label">Czy jest już termin, np. rozprawy?</legend>
            <div class="cf-choices">
              <label v-for="answer in ['Tak', 'Nie', 'Nie wiem']" :key="answer" class="cf-choice"><input type="radio" name="term" :value="answer" /><span>{{ answer }}</span></label>
            </div>
          </fieldset>
          <div class="cf-item">
            <label class="cf-label" :for="`${id}-party-0`">Inne osoby lub firmy w&nbsp;sprawie</label>
            <input v-for="(_, i) in parties" :id="`${id}-party-${i}`" :key="i" ref="partyInputs" v-model="parties[i]" class="cf-field" type="text" name="party" :aria-label="i ? `Inna osoba lub firma, ${i + 1}` : undefined" :aria-describedby="`${id}-party-hint`" />
            <p :id="`${id}-party-hint`" class="cf-hint">Sprawdzę, czy mogę poprowadzić sprawę.</p>
            <button type="button" class="cf-add" @click="addParty">Dodaj kolejną osobę lub firmę</button>
          </div>
        </div>
      </details>
    </div>

    <label class="cf-choice cf-consent"><input type="checkbox" name="consent" required /><span>Znam informację o&nbsp;przetwarzaniu danych.</span></label>
    <p class="cf-hint cf-legal">Administratorem danych jest Kancelaria Adwokacka Jakub Pyszyński. Dane posłużą tylko do obsługi zgłoszenia. <a href="#kontakt">Pełna informacja</a></p>

    <button type="submit" class="cf-send">Wyślij zgłoszenie</button>
    <p v-if="done" ref="status" class="cf-status" role="status" tabindex="-1">To podgląd strony, więc zgłoszenie nie zostało wysłane. Proszę dzwonić: <a :href="PHONE.href">{{ PHONE.label }}</a></p>
  </form>
</template>

<style scoped>
.cf {
  color: var(--cf-ink);
  font-size: 17px;
  line-height: 1.5;
}
.cf *,
.cf *::before {
  box-sizing: border-box;
}
.cf p,
.cf h3,
.cf fieldset {
  margin: 0;
}
.cf fieldset {
  min-width: 0;
  padding: 0;
  border: 0;
}
.cf legend {
  padding: 0;
}
.cf a {
  color: inherit;
  text-underline-offset: 4px;
}
.cf-title {
  font-size: 30px;
  line-height: 1.15;
}
.cf-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
  margin-top: 32px;
}
.cf-item--wide {
  grid-column: 1 / -1;
}
.cf-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
}
.cf-label {
  display: block;
  margin-bottom: 8px;
  font-size: 16px;
  font-weight: 600;
  line-height: 1.4;
}
.cf-hint {
  color: var(--cf-muted);
  font-size: 15px;
  font-weight: 400;
}
.cf-field {
  display: block;
  width: 100%;
  min-height: 54px;
  margin: 0;
  padding: 13px var(--cf-pad, 16px);
  border: 0 solid var(--cf-line);
  border-width: var(--cf-border, 1px);
  border-radius: var(--cf-radius, 0);
  background: var(--cf-field);
  color: inherit;
  font: inherit;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}
.cf-field:hover {
  border-color: var(--cf-ink);
}
.cf-field:user-invalid {
  box-shadow: inset 0 -3px 0 var(--cf-accent);
}
textarea.cf-field {
  min-height: 132px;
  resize: vertical;
}
.cf-field + .cf-field,
.cf-field + .cf-hint {
  margin-top: 8px;
}
.cf-select {
  position: relative;
}
.cf-select .cf-field {
  appearance: none;
  padding-right: 44px;
}
.cf-select svg {
  position: absolute;
  top: 19px;
  right: var(--cf-pad, 16px);
  pointer-events: none;
}

/* Two joined buttons: one of them is always on */
.cf-ways {
  display: grid;
  grid-template-columns: 1fr 1fr;
}
.cf-way {
  position: relative;
  display: grid;
  place-items: center;
  min-height: 54px;
  border: 1px solid var(--cf-line);
  background: var(--cf-field);
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease;
}
.cf-way:first-child {
  border-right: 0;
  border-radius: var(--cf-radius, 0) 0 0 var(--cf-radius, 0);
}
.cf-way:last-child {
  border-left: 0;
  border-radius: 0 var(--cf-radius, 0) var(--cf-radius, 0) 0;
}
.cf-way input {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: pointer;
}
.cf-way:has(:checked) {
  border-color: var(--cf-ink);
  background: var(--cf-ink);
  color: var(--cf-on-ink, #fff);
  font-weight: 600;
}

.cf-choices {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 24px;
}
.cf-choice {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  min-height: 44px;
  cursor: pointer;
}
.cf-choice input {
  flex: none;
  width: 22px;
  height: 22px;
  margin: 0;
  accent-color: var(--cf-accent);
}

.cf-more > summary {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 44px;
  font-weight: 600;
  list-style: none;
  cursor: pointer;
}
.cf-more > summary::-webkit-details-marker {
  display: none;
}
.cf-more > summary::before {
  content: '';
  width: 14px;
  height: 14px;
  margin-right: 6px;
  background: linear-gradient(currentColor, currentColor) center / 100% 2px no-repeat, linear-gradient(currentColor, currentColor) center / 2px 100% no-repeat;
  transition: background-size 0.2s ease;
}
.cf-more[open] > summary::before {
  background-size: 100% 2px, 2px 0;
}
.cf-more > .cf-grid {
  margin-top: 16px;
}
.cf-add {
  min-height: 44px;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  font-weight: 600;
  text-align: left;
  text-decoration: underline;
  text-underline-offset: 5px;
  cursor: pointer;
}

.cf-consent {
  margin-top: 24px;
  padding: 6px 0; /* for a second line; one line stays 44px high */
}
.cf-legal {
  max-width: 60ch;
}
.cf-send {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 58px;
  margin-top: 28px;
  padding: 0 34px;
  border: 0;
  border-radius: var(--cf-btn-radius, 0);
  background: var(--cf-accent);
  color: var(--cf-accent-ink);
  font: inherit;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease;
}
.cf-send:hover {
  background: var(--cf-accent-hover);
}
.cf-status {
  margin-top: 20px !important;
  padding: 16px 0 0;
  border-top: 2px solid var(--cf-accent);
}

.cf :focus-visible,
.cf-way:has(:focus-visible) {
  outline: 2px solid var(--cf-focus);
  outline-offset: 3px;
}
.cf-way :focus-visible {
  outline: 0;
}

@media (max-width: 640px) {
  .cf-grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 20px;
  }
  .cf-send {
    width: 100%;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cf *,
  .cf *::before {
    transition: none !important;
  }
}
</style>
