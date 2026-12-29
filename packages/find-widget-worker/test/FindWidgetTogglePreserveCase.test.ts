import { beforeEach, expect, test } from '@jest/globals'
import { EditorWorker } from '@lvce-editor/rpc-registry'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as FindWidgetRefreshWithEditor from '../src/parts/FindWidgetRefreshWithEditor/FindWidgetRefreshWithEditor.ts'
import * as FindWidgetTogglePreserveCase from '../src/parts/FindWidgetTogglePreserveCase/FindWidgetTogglePreserveCase.ts'

const editor: { lines: readonly string[] } = { lines: [] }

beforeEach(() => {
  editor.lines = []
  EditorWorker.registerMockRpc({
    'Editor.getLines2': (): readonly string[] => editor.lines,
  })
})

test('togglePreserveCase - toggles from false to true', async () => {
  const state = createDefaultState()
  const result = await FindWidgetTogglePreserveCase.togglePreserveCase(state)
  expect(result.preserveCase).toBe(true)
})

test('togglePreserveCase - toggles from true to false', async () => {
  const state = { ...createDefaultState(), preserveCase: true }
  const result = await FindWidgetTogglePreserveCase.togglePreserveCase(state)
  expect(result.preserveCase).toBe(false)
})

test('togglePreserveCase - recomputes matches when enabling preserve case', async () => {
  const state = {
    ...createDefaultState(),
    lines: ['ABC', 'abc', 'Abc'],
    matchCount: 1,
    matches: new Uint32Array([0]),
    value: 'abc',
  }
  const { lines, value } = state
  editor.lines = lines

  const result = await FindWidgetTogglePreserveCase.togglePreserveCase(state)
  const expected = FindWidgetRefreshWithEditor.refresh(state, value, 0)

  expect(result.preserveCase).toBe(true)
  expect(result.value).toBe(value)
  expect(result.matchCount).toBe(3)
  expect(result.matches).toStrictEqual(expected.matches)
})

test('togglePreserveCase - recomputes matches when disabling preserve case', async () => {
  const state = {
    ...createDefaultState(),
    lines: ['ABC', 'abc', 'Abc'],
    matchCount: 1,
    matches: new Uint32Array([0]),
    preserveCase: true,
    value: 'abc',
  }
  const { lines, value } = state
  editor.lines = lines

  const result = await FindWidgetTogglePreserveCase.togglePreserveCase(state)
  const expected = FindWidgetRefreshWithEditor.refresh(state, value, 0)

  expect(result.preserveCase).toBe(false)
  expect(result.value).toBe(value)
  expect(result.matchCount).toBe(3)
  expect(result.matches).toStrictEqual(expected.matches)
})
