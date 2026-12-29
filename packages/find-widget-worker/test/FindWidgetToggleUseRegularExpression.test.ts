import { beforeEach, expect, test } from '@jest/globals'
import { EditorWorker } from '@lvce-editor/rpc-registry'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as FindWidgetRefreshWithEditor from '../src/parts/FindWidgetRefreshWithEditor/FindWidgetRefreshWithEditor.ts'
import * as FindWidgetToggleUseRegularExpression from '../src/parts/FindWidgetToggleUseRegularExpression/FindWidgetToggleUseRegularExpression.ts'

const editor: { lines: readonly string[] } = { lines: [] }

beforeEach(() => {
  editor.lines = []
  EditorWorker.registerMockRpc({
    'Editor.getLines2': (): readonly string[] => editor.lines,
  })
})

test('toggleUseRegularExpression - toggles from false to true', async () => {
  const state = createDefaultState()
  const result = await FindWidgetToggleUseRegularExpression.toggleUseRegularExpression(state)
  expect(result.useRegularExpression).toBe(true)
})

test('toggleUseRegularExpression - toggles from true to false', async () => {
  const state = { ...createDefaultState(), useRegularExpression: true }
  const result = await FindWidgetToggleUseRegularExpression.toggleUseRegularExpression(state)
  expect(result.useRegularExpression).toBe(false)
})

test('toggleUseRegularExpression - recomputes matches using regex', async () => {
  const base = {
    ...createDefaultState(),
    lines: ['abc123', 'def', 'abc'],
    value: 'abc\\d+',
  }
  editor.lines = base.lines
  const refreshed = FindWidgetRefreshWithEditor.refresh(base, base.value, 0)
  expect(refreshed.matchCount).toBe(0)
  const afterToggle = await FindWidgetToggleUseRegularExpression.toggleUseRegularExpression(refreshed)
  expect(afterToggle.useRegularExpression).toBe(true)
  expect(afterToggle.matchCount).toBe(1)
})
