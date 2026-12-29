import { beforeEach, expect, test } from '@jest/globals'
import { EditorWorker } from '@lvce-editor/rpc-registry'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as FindWidgetRefreshWithEditor from '../src/parts/FindWidgetRefreshWithEditor/FindWidgetRefreshWithEditor.ts'
import * as FindWidgetToggleMatchWholeWord from '../src/parts/FindWidgetToggleMatchWholeWord/FindWidgetToggleMatchWholeWord.ts'

const editor: { lines: readonly string[] } = { lines: [] }

beforeEach(() => {
  editor.lines = []
  EditorWorker.registerMockRpc({
    'Editor.getLines2': (): readonly string[] => editor.lines,
  })
})

test('toggleMatchWholeWord - toggles and recomputes matches', async () => {
  const base = {
    ...createDefaultState(),
    lines: ['foo bar', 'foobar', 'foo'],
    value: 'foo',
  }
  editor.lines = base.lines
  const refreshed = FindWidgetRefreshWithEditor.refresh(base, base.value, 0)
  expect(refreshed.matchCount).toBe(3)
  const afterToggle = await FindWidgetToggleMatchWholeWord.toggleMatchWholeWord(refreshed)
  expect(afterToggle.matchWholeWord).toBe(true)
  expect(afterToggle.matchCount).toBe(2)
})
