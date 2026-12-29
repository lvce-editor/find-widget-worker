import { expect, test } from '@jest/globals'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as FocusSource from '../src/parts/FocusSource/FocusSource.ts'
import * as HandleFindWidgetFocus from '../src/parts/HandleFindWidgetFocus/HandleFindWidgetFocus.ts'

test('handleFindWidgetFocus - same focus from user re-publishes focus context', () => {
  const state = { ...createDefaultState(), focus: 1, focusVersion: 4 }
  const result = HandleFindWidgetFocus.handleFindWidgetFocus(state, 1)
  expect(result).not.toBe(state)
  expect(result.focus).toBe(1)
  expect(result.focusSource).toBe(FocusSource.User)
  expect(result.focusVersion).toBe(5)
})

test('handleFindWidgetFocus - no focus key returns same state', () => {
  const state = { ...createDefaultState(), focus: 1 }
  const result = HandleFindWidgetFocus.handleFindWidgetFocus(state, 0)
  expect(result).toBe(state)
})

test('handleFindWidgetFocus - updates focus and source when different', () => {
  const state = { ...createDefaultState(), focus: 1 }
  const result = HandleFindWidgetFocus.handleFindWidgetFocus(state, 2)
  expect(result).not.toBe(state)
  expect(result.focus).toBe(2)
  expect(result.focusSource).toBe(FocusSource.User)
})
