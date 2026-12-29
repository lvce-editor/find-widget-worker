import { beforeEach, expect, test } from '@jest/globals'
import { EditorWorker } from '@lvce-editor/rpc-registry'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as NavigateFromEditor from '../src/parts/NavigateFromEditor/NavigateFromEditor.ts'

const editor: { lines: readonly string[] } = { lines: [] }
const setSelections: string[] = []

beforeEach(() => {
  editor.lines = []
  setSelections.length = 0
  EditorWorker.registerMockRpc({
    'Editor.getLines2': (): readonly string[] => editor.lines,
    'Editor.setSelections2': (_editorUid: number, selections: Uint32Array): undefined => {
      setSelections.push([...selections].join(','))
      return undefined
    },
  })
})

test('focusNext - moves to the next match of the editor content after an edit', async () => {
  // The widget cached one match on line 0; the editor now has a second match on line 1.
  const state = {
    ...createDefaultState(),
    lines: ['foo'],
    matchCount: 1,
    matches: new Uint32Array([0, 0, 3]),
    matchIndex: 0,
    value: 'foo',
  }
  const editorLines = ['foo', 'x foo']
  editor.lines = editorLines
  const result = await NavigateFromEditor.focusNext(state)
  expect(result.matchCount).toBe(2)
  expect(result.matchIndex).toBe(1)
  expect(result.lines).toStrictEqual(editorLines)
  expect(setSelections).toStrictEqual(['1,2,1,5'])
})

test('focusPrevious - wraps to the last match of the current editor content', async () => {
  const state = {
    ...createDefaultState(),
    lines: ['foo'],
    matchCount: 1,
    matches: new Uint32Array([0, 0, 3]),
    matchIndex: 0,
    value: 'foo',
  }
  editor.lines = ['foo', 'foo', 'foo']
  const result = await NavigateFromEditor.focusPrevious(state)
  expect(result.matchCount).toBe(3)
  expect(result.matchIndex).toBe(2)
  expect(setSelections).toStrictEqual(['2,0,2,3'])
})
