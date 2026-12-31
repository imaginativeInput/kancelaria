<!--
  A provision in print, word for word, with the time limit circled by pen and an arrow to a note in
  the margin: what it means, in his own words. The pen starts when the line has come into view.

  `quote` is [text before the term, the term, text after it] and `note` the words by hand. On wide
  screens the note stands beside its line in the right margin, which is --notes wide and --gap away
  from the text; on phones it stands between the lines. Screen readers get the provision in one
  piece, then the term with the note. `wait` holds the pen back for so many ms after the page has
  opened, for a page that opens with a movement of its own.
-->
<script setup>
import { computed, onBeforeUnmount, onMounted, reactive, ref, shallowRef } from 'vue';
import { useInView } from '../../composables/useInView';
import PenMarks from './PenMarks.vue';

const props = defineProps({
  quote: { type: Array, required: true },
  note: { type: String, required: true },
  wait: { type: Number, default: 0 },
});

const word = ref(null);
const own = ref(null);
const marks = shallowRef([]);
const seen = useInView(word, '-12%');
const ready = ref(!props.wait);
const on = computed(() => seen.value && ready.value);
let timer = 0;
onMounted(() => {
  marks.value = [reactive({ word: word.value, note: own.value, kind: 'loop', on })];
  if (props.wait) timer = setTimeout(() => (ready.value = true), props.wait);
});
onBeforeUnmount(() => clearTimeout(timer));
</script>

<template>
  <div class="marked-law">
    <blockquote>
      <p>
        <span>„{{ quote[0] }}<span ref="word" class="marked">{{ quote[1] }}</span></span>
        <span ref="own" class="own" aria-hidden="true">{{ note }}</span>
        <span class="after">{{ quote[2].trim() }}”</span>
      </p>
    </blockquote>
    <p class="spoken">{{ quote[1] }} {{ note }}</p>
    <PenMarks v-if="marks.length" :marks="marks" />
  </div>
</template>

<style scoped>
.marked-law {
  position: relative; /* the pen draws over it */
  padding-right: calc(var(--notes) + var(--gap));
}
blockquote,
blockquote p {
  margin: 0;
}
.marked {
  margin: 0 0.34em; /* room for the pen */
  white-space: nowrap;
}
.after {
  display: block; /* the term ends its line, so that the arrow has a clear way to the note */
  text-wrap: pretty;
}
.own {
  /* no `top`: it stays with the line that it follows in the text, a little lower */
  position: absolute;
  right: 0;
  width: var(--notes);
  margin-top: 0.5em;
  color: var(--pen);
  font: italic 400 clamp(20px, 1.75vw, 28px) / 1.3 Literata, Georgia, serif;
  letter-spacing: 0;
  text-wrap: balance;
}
@media (max-width: 767.98px) {
  .marked-law {
    padding-right: 0;
  }
  .own {
    position: static;
    display: block;
    width: auto;
    margin: 0.5em 0 0.7em 36px; /* room for the arrow */
  }
}
.spoken {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: 0;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
</style>
