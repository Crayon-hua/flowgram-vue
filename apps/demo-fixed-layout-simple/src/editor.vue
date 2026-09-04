<script setup lang="ts">
import { EditorRenderer, FixedLayoutEditorProvider, isFixedLayoutEditorReady } from './editor-bridge';
import { useEditorProps } from './composables/use-editor-props';
import FlowSelect from './components/flow-select.vue';
import Minimap from './components/minimap.vue';
import NodeAddPanel from './components/node-add-panel.vue';
import Tools from './components/tools.vue';

const editorProps = useEditorProps();
</script>

<template>
  <div v-if="!isFixedLayoutEditorReady" class="editor-stub">
    <h1>Fixed layout editor is still a stub</h1>
    <p>
      Converted Vue demo is ready (native HTML + CSS, no Semi). Canvas needs
      <code>@flowgram.ai/fixed-layout-editor</code> from Wave 6 <code>wt-editors</code>.
    </p>
    <p>
      Until then run <code>pnpm --filter @flowgram.ai/playground-app dev</code>.
    </p>
  </div>
  <FixedLayoutEditorProvider v-else v-bind="editorProps">
    <div class="demo-fixed-container">
      <div class="demo-fixed-layout">
        <NodeAddPanel />
        <EditorRenderer class="demo-fixed-editor" />
      </div>
    </div>
    <Tools />
    <FlowSelect />
    <Minimap />
  </FixedLayoutEditorProvider>
</template>

<style scoped>
.editor-stub {
  display: grid;
  place-content: center;
  min-height: 100%;
  padding: 32px;
  font-family: ui-sans-serif, system-ui, sans-serif;
  text-align: center;
}
</style>
