import { expect, test } from '@jest/globals'
import type { FindWidgetState } from '../src/parts/FindWidgetState/FindWidgetState.ts'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as FindWidgetHandleResizerPointerMove from '../src/parts/FindWidgetHandleResizerPointerMove/FindWidgetHandleResizerPointerMove.ts'

test('handleResizerPointerMove - returns same state when not dragging', async () => {
  const state: FindWidgetState = {
    ...createDefaultState(),
    resizerPointerDown: false,
  }
  const result = await FindWidgetHandleResizerPointerMove.handleResizerPointerMove(state, 300, 0)
  expect(result).toBe(state)
})

test('handleResizerPointerMove - keeps the right edge fixed when clamped to minWidth', async () => {
  const state: FindWidgetState = {
    ...createDefaultState(),
    minWidth: 300,
    resizerPointerDown: true,
    width: 400,
    x: 100,
  }
  // right edge is 500; dragging to 300 would need 200px, so the width clamps to 300
  const result = await FindWidgetHandleResizerPointerMove.handleResizerPointerMove(state, 300, 0)
  expect(result.width).toBe(300)
  expect(result.x).toBe(200)
  expect(result.x + result.width).toBe(500)
})

test('handleResizerPointerMove - dragging right past minWidth never widens the widget', async () => {
  const state: FindWidgetState = {
    ...createDefaultState(),
    minWidth: 300,
    resizerPointerDown: true,
    width: 300,
    x: 200,
  }
  const result = await FindWidgetHandleResizerPointerMove.handleResizerPointerMove(state, 480, 0)
  expect(result.width).toBe(300)
  expect(result.x).toBe(200)
})

test('handleResizerPointerMove - does not extend past the editor left edge', async () => {
  const state: FindWidgetState = {
    ...createDefaultState(),
    editorX: 50,
    minWidth: 300,
    resizerPointerDown: true,
    width: 400,
    x: 100,
  }
  const result = await FindWidgetHandleResizerPointerMove.handleResizerPointerMove(state, 0, 0)
  expect(result.x).toBe(50)
  expect(result.width).toBe(450)
  expect(result.x + result.width).toBe(500)
})

test('handleResizerPointerMove - expands beyond minWidth if dragged left', async () => {
  const state: FindWidgetState = {
    ...createDefaultState(),
    minWidth: 300,
    resizerPointerDown: true,
    width: 400,
    x: 100,
  }
  const result = await FindWidgetHandleResizerPointerMove.handleResizerPointerMove(state, 50, 0)
  expect(result.x).toBe(50)
  expect(result.width).toBe(450)
})
