<script setup lang="ts">
const title = 'FlowGram.vue';
</script>

<template>
  <main class="hero">
    <h1>{{ title }}</h1>
    <p>Vue 3 workspace is up. Canvas packages land in later waves.</p>
  </main>
</template>

<style scoped>
.hero {
  box-sizing: border-box;
  display: grid;
  place-items: center;
  min-height: 100%;
  padding: 24px;
  font-family: ui-sans-serif, system-ui, sans-serif;
  text-align: center;
}

h1 {
  margin: 0 0 8px;
  font-size: 2rem;
}

p {
  margin: 0;
  color: #4b5563;
}
</style>
