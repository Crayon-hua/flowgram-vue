<script setup lang="ts">
import { nodeRegistries } from '../node-registries';
import { useAddNode } from '../composables/use-add-node';
import { useClientContext, usePlayground } from '../editor-bridge';

const props = defineProps<{
  from: { id?: string };
  to?: unknown;
  hoverActivated: boolean;
}>();

const playground = usePlayground();
const context = useClientContext();
const { handleAdd } = useAddNode();

function onPick(registry: (typeof nodeRegistries)[number]) {
  const json = registry.onAdd?.(context, props.from);
  handleAdd(json, props.from);
}
</script>

<template>
  <details v-if="!playground.config.readonlyOrDisabled" class="adder">
    <summary
      class="dot"
      :style="{
        width: hoverActivated ? '15px' : '6px',
        height: hoverActivated ? '15px' : '6px',
      }"
    >
      {{ hoverActivated ? '+' : '' }}
    </summary>
    <div class="menu">
      <button
        v-for="registry in nodeRegistries"
        :key="registry.type"
        type="button"
        @click="onPick(registry)"
      >
        {{ registry.type }}
      </button>
    </div>
  </details>
</template>

<style scoped>
.adder {
  position: relative;
}
.dot {
  display: block;
  background: rgb(143, 149, 158);
  color: #3370ff;
  border-radius: 50%;
  cursor: pointer;
  list-style: none;
  text-align: center;
  line-height: 15px;
  font-size: 12px;
}
.dot::-webkit-details-marker {
  display: none;
}
.menu {
  position: absolute;
  z-index: 20;
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 8px;
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 6px;
}
</style>
