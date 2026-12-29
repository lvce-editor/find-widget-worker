import { expect, test } from '@jest/globals'
import { EditorWorker } from '@lvce-editor/rpc-registry'
import type { FindWidgetState } from '../src/parts/FindWidgetState/FindWidgetState.ts'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as FindRegexMatches from '../src/parts/FindRegexMatches/FindRegexMatches.ts'
import * as GetSearchRegex from '../src/parts/GetSearchRegex/GetSearchRegex.ts'
import { replace } from '../src/parts/Replace/Replace.ts'

// The pre-edit and post-edit reads of the editor lines are also recorded; select the edit itself.
const findApplyEdits = (invocations: readonly (readonly unknown[])[]): readonly unknown[] | undefined => {
  return invocations.find((invocation) => invocation[0] === 'Editor.applyDocumentEdits')
}

const createState = (lines: readonly string[]): FindWidgetState => {
  const value = 'foo'
  const replacement = 'baz'
  const matchIndex = 1
  const base = createDefaultState()
  const regex: RegExp = GetSearchRegex.getSearchRegex(value)
  const matches: Uint32Array = FindRegexMatches.findRegexMatches(lines, regex)
  return {
    ...base,
    editorUid: 1,
    lines,
    matchCount: Math.floor(matches.length / 3),
    matches,
    matchIndex,
    replacement,
    value,
  }
}

// Returns the given lines for each successive read: first the content before the edit, then after it.
const mockEditorLines = (...reads: readonly (readonly string[])[]): void => {
  let index = 0
  const commandMap = {
    'Editor.applyDocumentEdits': (): undefined => {
      return undefined
    },
    'Editor.getLines2': (): readonly string[] => {
      const lines = reads[Math.min(index, reads.length - 1)]
      index++
      return lines
    },
  }
  EditorWorker.registerMockRpc(commandMap)
}

test('replace - applies edit for focused match', async () => {
  const lines = ['foo bar foo']
  using mockRpc = EditorWorker.registerMockRpc({
    'Editor.applyDocumentEdits': (): undefined => {
      return undefined
    },
    'Editor.getLines2': (): readonly string[] => lines,
  })

  const state = createState(lines)
  await replace(state)

  expect(findApplyEdits(mockRpc.invocations)).toStrictEqual([
    'Editor.applyDocumentEdits',
    1,
    [
      {
        endOffset: 11,
        inserted: 'baz',
        origin: 'find-widget.replace',
        startOffset: 8,
      },
    ],
  ])
})

test('replace - edits the focused match of the current editor content, not the cached lines', async () => {
  const cached = ['foo bar foo']
  const current = ['foo foo bar foo']
  const newLines = ['baz foo bar foo']
  let reads = 0
  using mockRpc = EditorWorker.registerMockRpc({
    'Editor.applyDocumentEdits': (): undefined => {
      return undefined
    },
    'Editor.getLines2': (): readonly string[] => {
      reads++
      return reads === 1 ? current : newLines
    },
  })

  const state = createState(cached)
  await replace(state)

  // The second 'foo' of the current content is at offsets 4-7.
  expect(findApplyEdits(mockRpc.invocations)).toStrictEqual([
    'Editor.applyDocumentEdits',
    1,
    [
      {
        endOffset: 7,
        inserted: 'baz',
        origin: 'find-widget.replace',
        startOffset: 4,
      },
    ],
  ])
})

test('replace - updates lines after replacement', async () => {
  const newLines = ['foo bar baz']
  mockEditorLines(['foo bar foo'], newLines)

  const state = createState(['foo bar foo'])
  const result = await replace(state)

  expect(result.lines).toStrictEqual(newLines)
  expect(result.matchCount).toBe(1)
})
