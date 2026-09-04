/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */
import { FlowOperationService, usePlayground, useService } from '../editor-bridge';

export function useAddNode() {
  const playground = usePlayground();
  const flowOperationService = useService(FlowOperationService);

  const handleAdd = (addProps: { blocks?: unknown[] } & Record<string, unknown>, dropNode: unknown) => {
    const entity = flowOperationService.addFromNode(dropNode, {
      ...addProps,
      blocks: addProps.blocks ? addProps.blocks : undefined,
    });
    setTimeout(() => {
      playground.scrollToView({
        bounds: entity.bounds,
        scrollToCenter: true,
      });
    }, 10);
    return entity;
  };

  const handleAddBranch = (addProps: unknown, dropNode: { index: number; originParent: unknown }) => {
    return flowOperationService.addBlock(dropNode.originParent, addProps, {
      index: dropNode.index + 1,
    });
  };

  return { handleAdd, handleAddBranch };
}
