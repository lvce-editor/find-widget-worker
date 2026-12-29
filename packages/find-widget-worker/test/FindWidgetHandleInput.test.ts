import { beforeEach, jest, test, expect } from '@jest/globals'
import { InputSource } from '@lvce-editor/constants'
import { EditorWorker } from '@lvce-editor/rpc-registry'
import type { FindWidgetState } from '../src/parts/FindWidgetState/FindWidgetState.ts'
import * as CreateDefaultState from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as FindWidgetHandleInput from '../src/parts/HandleInput/HandleInput.ts'

const setSelections = jest.fn()

// The editor's current content; the find widget must search this, not the lines it cached when opened.
const editor: { lines: readonly string[] } = { lines: [] }

beforeEach(() => {
  setSelections.mockClear()
  editor.lines = []
  EditorWorker.registerMockRpc({
    'Editor.getLines2': (): readonly string[] => editor.lines,
    'Editor.setSelections2': setSelections,
  })
})

test('handleInput - updates value, matches and matchCount (default user)', async () => {
  const lines = ['Hello World', 'hello world', 'HELLO']
  const state: FindWidgetState = {
    ...CreateDefaultState.createDefaultState(),
    lines,
  }
  editor.lines = lines
  const result: FindWidgetState = await FindWidgetHandleInput.handleInput(state, 'hello')
  expect(result.value).toBe('hello')
  expect(result.inputSource).toBe(InputSource.User)
  expect([...result.matches]).toStrictEqual([0, 0, 5, 1, 0, 5, 2, 0, 5])
  expect(result.matchCount).toBe(3)
  expect(result.matchIndex).toBe(0)
  const { editorUid } = state
  expect(setSelections).toHaveBeenCalledWith(editorUid, new Uint32Array([0, 0, 0, 5]))
  expect(result.selections).toStrictEqual([0, 0, 0, 5])
})

test('handleInput - uses provided inputSource', async () => {
  const lines = ['abc', 'ABC']
  const state: FindWidgetState = {
    ...CreateDefaultState.createDefaultState(),
    lines,
  }
  editor.lines = lines
  const result: FindWidgetState = await FindWidgetHandleInput.handleInput(state, 'abc', InputSource.Script)
  expect(result.value).toBe('abc')
  expect(result.inputSource).toBe(InputSource.Script)
  expect(setSelections).not.toHaveBeenCalled()
})

test.each(['missing', ''])('handleInput does not select when search has no matches: %s', async (value) => {
  const lines = ['hello']
  const state = { ...CreateDefaultState.createDefaultState(), lines }
  editor.lines = lines
  await FindWidgetHandleInput.handleInput(state, value)
  expect(setSelections).not.toHaveBeenCalled()
})

test('handleInput does not select stale matches for an invalid regex', async () => {
  const lines = ['hello']
  const state = {
    ...CreateDefaultState.createDefaultState(),
    lines,
    matchCount: 1,
    matches: new Uint32Array([0, 0, 5]),
    useRegularExpression: true,
  }
  editor.lines = lines
  await FindWidgetHandleInput.handleInput(state, '[')
  expect(setSelections).not.toHaveBeenCalled()
})

test('handleInput - searches the current editor lines after lines were inserted above the match', async () => {
  // The widget opened with 'hello' on line 0; the editor then gained two lines above it.
  const state: FindWidgetState = {
    ...CreateDefaultState.createDefaultState(),
    lines: ['hello'],
  }
  editor.lines = ['one', 'two', 'hello']
  const result = await FindWidgetHandleInput.handleInput(state, 'hello')
  expect(result.matchCount).toBe(1)
  expect([...result.matches]).toStrictEqual([2, 0, 5])
  const { editorUid } = state
  expect(setSelections).toHaveBeenCalledWith(editorUid, new Uint32Array([2, 0, 2, 5]))
})

test('handleInput - does not find text removed from the editor after the widget opened', async () => {
  const state: FindWidgetState = {
    ...CreateDefaultState.createDefaultState(),
    lines: ['hello', 'world'],
  }
  editor.lines = ['world']
  const result = await FindWidgetHandleInput.handleInput(state, 'hello')
  expect(result.matchCount).toBe(0)
  expect(setSelections).not.toHaveBeenCalled()
})
