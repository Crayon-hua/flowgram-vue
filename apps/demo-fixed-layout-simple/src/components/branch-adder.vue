<script setup lang="ts">
import { nanoid } from 'nanoid';

import { useClientContext } from '../editor-bridge';

const props = defineProps<{
  activated?: boolean;
  node: {
    firstChild?: { renderData?: { toggleMouseEnter: () => void; toggleMouseLeave: () => void } };
    flowNodeType: string;
    isVertical?: boolean;
  };
}>();

const ctx = useClientContext();
const { operation, playground } = ctx;
const nodeData = props.node.firstChild?.renderData;

function addBranch() {
  let block: { bounds: unknown };
  if (props.node.flowNodeType === 'multiOutputs') {
    block = operation.addBlock(props.node, {
      id: `output_${nanoid(5)}`,
      type: 'output',
      data: { title: 'New Ouput', content: '' },
    });
  } else if (props.node.flowNodeType === 'multiInputs') {
    block = operation.addBlock(props.node, {
      id: `input_${nanoid(5)}`,
      type: 'input',
      data: { title: 'New Input', content: '' },
    });
  } else {
    block = operation.addBlock(props.node, {
      id: `branch_${nanoid(5)}`,
      type: 'block',
      data: { title: 'New Branch', content: '' },
    });
  }
  setTimeout(() => {
    playground.scrollToView({ bounds: block.bounds, scrollToCenter: true });
  }, 10);
}

const className = [
  'demo-fixed-adder',
  props.node.isVertical ? '' : 'isHorizontal',
  props.activated ? 'activated' : '',
].join(' ');
</script>

<template>
  <div
    v-if="!playground.config.readonlyOrDisabled"
    :class="className"
    @mouseenter="nodeData?.toggleMouseEnter()"
    @mouseleave="nodeData?.toggleMouseLeave()"
  >
    <button type="button" class="plus" @click="addBranch">+</button>
  </div>
</template>

<style scoped>
.plus {
  flex-grow: 1;
  border: 0;
  background: transparent;
  color: inherit;
  cursor: pointer;
}
</style>
