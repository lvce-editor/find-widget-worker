import { expect, test } from '@jest/globals'
import { EditorWorker } from '@lvce-editor/rpc-registry'
import { applyEdits } from '../src/parts/ApplyEdits/ApplyEdits.ts'

test('applyEdits - forwards to Editor.applyEdit', async () => {
  const commandMap = {
    'Editor.applyDocumentEdits': (): undefined => {
      return undefined
    },
  }
  using mockRpc = EditorWorker.registerMockRpc(commandMap)

  await applyEdits(1, [
    {
      endOffset: 3,
      inserted: 'baz',
      origin: 'find-widget.replace',
      startOffset: 0,
    },
  ])

  expect(mockRpc.invocations).toStrictEqual([
    [
      'Editor.applyDocumentEdits',
      1,
      [
        {
          endOffset: 3,
          inserted: 'baz',
          origin: 'find-widget.replace',
          startOffset: 0,
        },
      ],
    ],
  ])
})
