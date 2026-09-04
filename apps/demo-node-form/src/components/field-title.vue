<script setup lang="ts">
defineProps<{ title?: string }>();
</script>

<template>
  <div class="field-title">
    <slot>{{ title }}</slot>
  </div>
</template>

<style scoped>
.field-title {
  padding-bottom: 4px;
}
</style>
