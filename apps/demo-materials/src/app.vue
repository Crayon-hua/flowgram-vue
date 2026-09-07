<script setup lang="ts">
import { ref } from 'vue';

import { BlurInput } from '@flowgram-vue/form-materials';

const blurValue = ref('hello materials');
</script>

<template>
  <div class="gallery">
    <header>
      <h1>form-materials gallery</h1>
      <p>
        Replaces Storybook + Semi. This Vite Vue page shows native CSS materials from
        <code>@flowgram-vue/form-materials</code>.
      </p>
    </header>

    <section>
      <h2>Hello</h2>
      <div class="hello">
        <strong>Hello, World</strong>
        <span>Welcome to Flowgram Materials.</span>
      </div>
    </section>

    <section>
      <h2>BlurInput</h2>
      <BlurInput
        :value="blurValue"
        placeholder="Type then blur"
        @change="blurValue = $event"
      />
      <p class="hint">committed value: {{ blurValue }}</p>
    </section>
  </div>
</template>

<style>
html,
body,
#app {
  margin: 0;
  min-height: 100%;
}
</style>

<style scoped>
.gallery {
  max-width: 720px;
  margin: 0 auto;
  padding: 32px 16px 64px;
  font-family: ui-sans-serif, system-ui, sans-serif;
  color: #111827;
}
header p,
.hint {
  color: #4b5563;
}
.hello {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 32px;
  border-radius: 12px;
  color: #fff;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
section {
  margin-top: 28px;
}
h1,
h2 {
  margin: 0 0 12px;
}
code {
  font-size: 0.9em;
}
</style>
