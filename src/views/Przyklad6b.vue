<!--
  Przykład 6b · Toga · w kolorze: Przykład 6 with every photo in natural colours. Everything else
  is Przyklad6.vue, so a change there shows here too.

  The portrait and the watch: scripts/jakub-photos.py. The signature and the seal (in assets/h6)
  are the CC0 photos of Przykład 6, cut the same way, with their colours:
  https://www.rawpixel.com/image/5940901 and https://www.rawpixel.com/image/8717910
-->
<script setup>
import paper from '../assets/h6/na-pismie-kolor.webp';
import seal from '../assets/h6/w-tajemnicy-kolor.webp';
import detailWatch from '../assets/team/detal-zegarek-kolor.webp';
import portrait from '../assets/team/jakub-smooth.webp';
import Przyklad6 from './Przyklad6.vue';

const PHOTOS = { portrait, paper, detailWatch, seal };
</script>

<template>
  <Przyklad6 site="p6b" :photos="PHOTOS" />
</template>
