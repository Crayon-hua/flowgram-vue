<script setup lang="ts">
import { Fragment, h } from 'vue';
import {
  Field,
  FreeLayoutEditor,
  type FieldRenderProps,
  type WorkflowJSON,
  type WorkflowNodeRegistry,
} from '@flowgram-vue/free-layout-editor';
import '@flowgram-vue/free-layout-editor/index.css';

import DefaultNode from './default-node.vue';

const initialData: WorkflowJSON = {
  nodes: [
    {
      id: 'start_0',
      type: 'start',
      meta: { position: { x: 80, y: 120 } },
      data: { title: 'Start', content: 'Start node' },
    },
    {
      id: 'node_0',
      type: 'custom',
      meta: { position: { x: 420, y: 120 } },
      data: { title: 'Custom', content: 'Drag a port to connect' },
    },
    {
      id: 'end_0',
      type: 'end',
      meta: { position: { x: 760, y: 120 } },
      data: { title: 'End', content: 'End node' },
    },
  ],
  edges: [
    { sourceNodeID: 'start_0', targetNodeID: 'node_0' },
    { sourceNodeID: 'node_0', targetNodeID: 'end_0' },
  ],
};

const nodeRegistries: WorkflowNodeRegistry[] = [
  {
    type: 'start',
    meta: {
      isStart: true,
      deleteDisable: true,
      copyDisable: true,
      defaultPorts: [{ type: 'output' }],
    },
  },
  {
    type: 'end',
    meta: {
      deleteDisable: true,
      copyDisable: true,
      defaultPorts: [{ type: 'input' }],
    },
  },
  {
    type: 'custom',
    meta: {},
    defaultPorts: [{ type: 'output' }, { type: 'input' }],
  },
];

const editorProps = {
  background: true,
  readonly: false,
  initialData,
  nodeRegistries,
  getNodeDefaultRegistry(type: string) {
    return {
      type,
      meta: { defaultExpanded: true },
      formMeta: {
        render: () =>
          h(Fragment, [
            h(Field, { name: 'title' }, {
              default: ({ field }: FieldRenderProps<string>) =>
                h('div', { class: 'playground-node-title' }, field.value),
            }),
            h('div', { class: 'playground-node-content' }, [
              h(Field, { name: 'content' }, { default: () => h('input') }),
            ]),
          ]),
      },
    };
  },
  materials: {
    renderDefaultNode: DefaultNode,
  },
  nodeEngine: { enable: true },
  history: { enable: true, enableChangeNode: true },
  onAllLayersRendered(ctx: { document: { fitView: (v: boolean) => void } }) {
    ctx.document.fitView(false);
  },
};
</script>

<template>
  <div class="playground-root">
    <FreeLayoutEditor v-bind="editorProps" />
  </div>
</template>

<style scoped>
.playground-root {
  position: relative;
  width: 100%;
  height: 100%;
}
</style>
