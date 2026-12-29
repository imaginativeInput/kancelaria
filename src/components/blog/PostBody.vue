<!--
  The text of one post (the `body` of posts.js). The page that shows it styles the headings,
  paragraphs and lists with :deep().
-->
<script setup>
defineProps({ blocks: { type: Array, required: true } });
</script>

<template>
  <div class="post-body">
    <template v-for="(block, i) in blocks" :key="i">
      <h2 v-if="block.h">{{ block.h }}</h2>
      <ul v-else-if="block.list">
        <li v-for="item in block.list" :key="item">{{ item }}</li>
      </ul>
      <p v-else>{{ block.p }}</p>
    </template>
  </div>
</template>
