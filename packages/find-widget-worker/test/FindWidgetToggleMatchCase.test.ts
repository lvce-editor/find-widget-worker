import { beforeEach, expect, test } from '@jest/globals'
import { EditorWorker } from '@lvce-editor/rpc-registry'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as FindWidgetRefreshWithEditor from '../src/parts/FindWidgetRefreshWithEditor/FindWidgetRefreshWithEditor.ts'
import * as FindWidgetToggleMatchCase from '../src/parts/FindWidgetToggleMatchCase/FindWidgetToggleMatchCase.ts'

const editor: { lines: readonly string[] } = { lines: [] }

beforeEach(() => {
  editor.lines = []
  EditorWorker.registerMockRpc({
    'Editor.getLines2': (): readonly string[] => editor.lines,
  })
})

test('toggleMatchCase - toggles from false to true', async () => {
  const state = createDefaultState()
  const result = await FindWidgetToggleMatchCase.toggleMatchCase(state)
  expect(result.matchCase).toBe(true)
})

test('toggleMatchCase - toggles from true to false', async () => {
  const state = { ...createDefaultState(), matchCase: true }
  const result = await FindWidgetToggleMatchCase.toggleMatchCase(state)
  expect(result.matchCase).toBe(false)
})

test('toggleMatchCase - recomputes matches', async () => {
  const lines = ['ABC', 'abc', 'Abc']
  const base = {
    ...createDefaultState(),
    lines,
    value: 'abc',
  }
  editor.lines = lines
  const refreshed = FindWidgetRefreshWithEditor.refresh(base, base.value, 0)
  expect(refreshed.matchCount).toBe(3)
  const afterToggle = await FindWidgetToggleMatchCase.toggleMatchCase(refreshed)
  expect(afterToggle.matchCase).toBe(true)
  expect(afterToggle.matchCount).toBe(1)
})

test('toggleMatchCase - recomputes matches from the current editor lines', async () => {
  const editorLines = ['ABC', 'abc']
  const state = {
    ...createDefaultState(),
    lines: ['stale'],
    value: 'abc',
  }
  editor.lines = editorLines
  const result = await FindWidgetToggleMatchCase.toggleMatchCase(state)
  expect(result.lines).toStrictEqual(editorLines)
  expect(result.matchCount).toBe(1)
  expect(result.matchCase).toBe(true)
})
