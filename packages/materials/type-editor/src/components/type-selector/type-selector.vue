<script setup lang="ts">
/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */
import { computed, onMounted, ref } from 'vue';
import { IJsonSchema } from '@flowgram-vue/json-schema';

import { useTypeDefinitionManager } from '../../contexts';
import type { DisableTypeInfo } from '../../types';
import type { TypeRegistryCreatorsAdapter } from '../../contexts';

defineOptions({ name: 'TypeSelector' });

const props = defineProps<{
  value?: IJsonSchema;
  disableTypes?: DisableTypeInfo[];
  defaultOpen?: boolean;
  disabled?: boolean;
  typeRegistryCreators?: TypeRegistryCreatorsAdapter<IJsonSchema>[];
}>();

const emit = defineEmits<{
  change: [val: IJsonSchema | undefined, ctx: { source: 'type-selector' | 'custom-panel' }];
  'dropdown-visible-change': [visible: boolean];
  blur: [];
}>();

const typeService = useTypeDefinitionManager();
const open = ref(!!props.defaultOpen);
const query = ref('');

const options = computed(() => {
  const disabled = new Map((props.disableTypes || []).map((d) => [d.type, d.reason]));
  return typeService.getTypeRegistriesWithParentType().map((config) => ({
    type: config.type,
    label: config.label,
    icon: config.icon,
    disabled: disabled.get(config.type),
    schema: config.getDefaultSchema?.() || { type: config.type },
  }));
});

const filtered = computed(() => {
  const q = query.value.toLowerCase();
  if (!q) {
    return options.value;
  }
  return options.value.filter((o) => o.label.toLowerCase().includes(q) || o.type.includes(q));
});

const currentLabel = computed(() => {
  if (!props.value) {
    return '';
  }
  return typeService.getComplexText(props.value);
});

onMounted(() => {
  if (props.defaultOpen) {
    emit('dropdown-visible-change', true);
  }
});

const select = (opt: (typeof options.value)[number]) => {
  if (opt.disabled) {
    return;
  }
  emit('change', opt.schema as IJsonSchema, { source: 'type-selector' });
  open.value = false;
  emit('dropdown-visible-change', false);
};
</script>

<template>
  <div class="fg-type-selector">
    <input
      class="fg-type-input"
      :disabled="props.disabled"
      :placeholder="currentLabel"
      :value="query"
      @focus="open = true; emit('dropdown-visible-change', true)"
      @blur="emit('blur')"
      @input="query = ($event.target as HTMLInputElement).value"
    />
    <div v-if="open && !props.disabled" class="fg-type-selector-panel">
      <div
        v-for="opt in filtered"
        :key="opt.type"
        class="fg-type-selector-item"
        :class="{ 'is-disabled': !!opt.disabled }"
        :title="opt.disabled"
        @mousedown.prevent="select(opt)"
      >
        <component :is="() => opt.icon" />
        <span>{{ opt.label }}</span>
      </div>
    </div>
  </div>
</template>
