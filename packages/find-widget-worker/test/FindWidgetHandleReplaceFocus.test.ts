import { expect, test } from '@jest/globals'
import { WhenExpression } from '@lvce-editor/constants'
import type { FindWidgetState } from '../src/parts/FindWidgetState/FindWidgetState.ts'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as FindWidgetHandleReplaceFocus from '../src/parts/FindWidgetHandleReplaceFocus/FindWidgetHandleReplaceFocus.ts'
import * as FocusSource from '../src/parts/FocusSource/FocusSource.ts'

test('handleReplaceFocus - same focus from user re-publishes focus context', () => {
  const state: FindWidgetState = {
    ...createDefaultState(),
    focus: WhenExpression.FocusSearchReplaceInput,
  }
  const { focusVersion } = state
  const result = FindWidgetHandleReplaceFocus.handleReplaceFocus(state)
  expect(result.focus).toBe(WhenExpression.FocusSearchReplaceInput)
  expect(result.focusSource).toBe(FocusSource.User)
  expect(result.focusVersion).toBe(focusVersion + 1)
})

test('handleReplaceFocus - updates focus and source when different', () => {
  const state: FindWidgetState = {
    ...createDefaultState(),
    focus: 1,
  }
  const result = FindWidgetHandleReplaceFocus.handleReplaceFocus(state)
  expect(result).not.toBe(state)
  expect(result.focus).toBe(WhenExpression.FocusSearchReplaceInput)
  expect(result.focusSource).toBe(FocusSource.User)
})

test('handleReplaceFocus - updates focus from empty', () => {
  const state: FindWidgetState = {
    ...createDefaultState(),
    focus: WhenExpression.Empty,
  }
  const result = FindWidgetHandleReplaceFocus.handleReplaceFocus(state)
  expect(result).not.toBe(state)
  expect(result.focus).toBe(WhenExpression.FocusSearchReplaceInput)
  expect(result.focusSource).toBe(FocusSource.User)
})
