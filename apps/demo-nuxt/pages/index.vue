<script setup lang="ts">
</script>

<template>
  <ClientOnly>
    <WorkflowEditor />
    <template #fallback>
      <p class="fallback">Loading editor…</p>
    </template>
  </ClientOnly>
</template>

<style scoped>
.fallback {
  padding: 32px;
  font-family: ui-sans-serif, system-ui, sans-serif;
}
</style>
