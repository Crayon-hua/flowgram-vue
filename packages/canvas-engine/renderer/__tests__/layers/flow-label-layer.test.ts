/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */

import { defineComponent } from 'vue';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { mount } from '@vue/test-utils';
import { Container, decorate, injectable, type interfaces } from 'inversify';
import {
  FlowDocument,
  FlowDocumentContainerModule,
  FlowDocumentContribution,
} from '@flowgram-vue/document';
import {
  createDefaultPlaygroundConfig,
  PlaygroundConfig,
  PlaygroundContainerModule,
} from '@flowgram-vue/core';

import { FlowLabelsLayer } from '../../src/layers/flow-labels-layer';
import { FlowRendererRegistry, FlowTextKey } from '../../src/flow-renderer-registry';
import { FlowRendererContribution } from '../../src/flow-renderer-contribution';
import { FlowRendererContainerModule } from '../../src/flow-renderer-container-module';
import { flowJson } from '../../__mocks__/flow-mock-node-json';
import { FlowLabelsMockRegister } from '../../__mocks__/flow-labels-mock-register';
import { FlowDocumentMockRegister } from '../../__mocks__/flow-document-container.mock';

class FlowRenderMockRegister implements FlowRendererContribution {
  registerRenderer(registry: FlowRendererRegistry): void {
    registry.registerLayers(FlowLabelsLayer);
  }
}

decorate(injectable(), FlowRenderMockRegister);

function createDocumentContainer(): interfaces.Container {
  const container = new Container();
  container.load(FlowDocumentContainerModule);
  container.bind(FlowDocumentContribution).to(FlowDocumentMockRegister);
  return container;
}

describe('flow-label-layer', () => {
  let container = createDocumentContainer();
  let document: FlowDocument;
  let registry: FlowRendererRegistry;

  beforeEach(() => {
    container = createDocumentContainer();
    container.load(FlowRendererContainerModule);
    container.load(PlaygroundContainerModule);
    container.bind(FlowRendererContribution).to(FlowRenderMockRegister);
    container.rebind(PlaygroundConfig).toConstantValue(createDefaultPlaygroundConfig());

    document = container.get<FlowDocument>(FlowDocument);
    document.init();
    document.registerFlowNodes(FlowLabelsMockRegister);
    document.fromJSON(flowJson);
    registry = container.get<FlowRendererRegistry>(FlowRendererRegistry);
    registry.init();
  });

  it('test ready', () => {
    registry.pipeline.renderer.layers.forEach((layer) => {
      layer?.onReady?.();
      expect(layer.node.style.zIndex).toEqual('9');
    });
  });

  it('test zoom', () => {
    registry.pipeline.renderer.layers.forEach((layer) => {
      layer?.onZoom?.(2);
      expect(layer.node!.style.transform).toEqual('scale(2)');
    });
  });

  it('test render', () => {
    vi.mock('@flowgram-vue/core', async (importOriginal) => {
      const contextMaker = {
        makeFormItemMaterialContext: vi.fn().mockReturnValue('mock-context'),
        isDragBranch: true,
        labelSide: 'left',
        isDroppableBranch: () => true,
        dropNodeId: 'mock',
        dragging: true,
        isDroppableNode: () => true,
      };
      return {
        ...(await importOriginal()),
        useService: vi.fn().mockReturnValue(contextMaker),
      };
    });
    const res: unknown[] = [];

    registry.pipeline.renderer.layers.forEach((layer) => {
      const render = (layer as any)?._render?.bind(layer);
      (layer as any).rendererRegistry = {
        getRendererComponent: () => ({
          renderer: () => null,
        }),
        getText: (key: string) => {
          if (key === FlowTextKey.LOOP_WHILE_TEXT) {
            return '123';
          }
          return;
        },
      };
      res.push(render());
    });

    const Wrapper = defineComponent({
      setup() {
        return () => res;
      },
    });
    const app = mount(Wrapper);
    expect(app.html()).toMatchSnapshot();
  });
});
