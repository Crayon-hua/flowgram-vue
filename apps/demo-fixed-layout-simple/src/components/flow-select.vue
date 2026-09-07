<script setup lang="ts">
import { ref, watch } from 'vue';

import { FlowLayoutDefault } from '@flowgram-vue/document';

import { FLOW_LIST } from '../data';
import { useClientContext } from '../editor-bridge';

const url = new URL(window.location.href);
const demoKey = ref(url.searchParams.get('demo') ?? 'condition');
const clientContext = useClientContext();

watch(
  demoKey,
  (key) => {
    const targetDemoJSON = FLOW_LIST[key];
    if (!targetDemoJSON) {
      return;
    }
    clientContext.history.stop();
    clientContext.history.clear();
    clientContext.document.fromJSON(targetDemoJSON);
    clientContext.history.start();
    clientContext.document.setLayout(
      targetDemoJSON.defaultLayout || FlowLayoutDefault.VERTICAL_FIXED_LAYOUT
    );
    if (url.searchParams.get('demo')) {
      url.searchParams.set('demo', key);
      window.history.pushState({}, '', `/?${url.searchParams.toString()}`);
    }
    setTimeout(() => {
      clientContext.playground.config.fitView(clientContext.document.root.bounds, true, 40);
    }, 20);
  },
  { immediate: true }
);
</script>

<template>
  <div class="flow-select">
    <label>Select Demo:</label>
    <select v-model="demoKey">
      <option v-for="key in Object.keys(FLOW_LIST)" :key="key" :value="key">
        {{ key }}
      </option>
    </select>
  </div>
</template>

<style scoped>
.flow-select {
  position: absolute;
  z-index: 100;
  display: flex;
  gap: 12px;
  align-items: center;
}
select {
  width: 180px;
  height: 32px;
  font-size: 16px;
}
</style>
