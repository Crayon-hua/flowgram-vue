<script setup lang="ts">
import { provide } from 'vue';

import { NodeRenderContextKey } from '../composables/use-node-render-context';
import type { NodeRenderReturnType } from '../composables/typings';

const props = defineProps<{
  value: NodeRenderReturnType;
}>();

provide(NodeRenderContextKey, props.value);
</script>

<template>
  <slot />
</template>
