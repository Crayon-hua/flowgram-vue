/**
 * Copyright (c) 2025 Bytedance Ltd. and/or its affiliates
 * SPDX-License-Identifier: MIT
 */
import { main } from '../../src/runtime';

export default defineEventHandler(async (event) => {
  if (event.method === 'GET') {
    setResponseStatus(event, 405);
    return { message: 'Please use POST method' };
  }
  try {
    const body = await readBody<{ json?: unknown }>(event);
    const data = await main(body?.json as never);
    return { success: true, data };
  } catch (error) {
    setResponseStatus(event, 500);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
});
