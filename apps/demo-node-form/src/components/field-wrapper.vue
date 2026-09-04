<script setup lang="ts">
defineProps<{
  required?: boolean;
  title?: string;
  error?: string;
  note?: string;
}>();
</script>

<template>
  <div class="field-wrapper">
    <div class="field-title">
      {{ title }}
      <p v-if="note" class="field-note">{{ note }}</p>
      <span v-if="required" class="required">*</span>
    </div>
    <slot />
    <p class="error-message">{{ error }}</p>
    <br v-if="note" />
  </div>
</template>
