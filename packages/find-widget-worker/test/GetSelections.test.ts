import { expect, test } from '@jest/globals'
import { EditorWorker } from '@lvce-editor/rpc-registry'
import { getSelections } from '../src/parts/GetSelections/GetSelections.ts'

test('getSelections', async () => {
  const mockSelections = [1, 2, 3]
  const commandMap = {
    'Editor.getSelections2': (): number[] => {
      return mockSelections
    },
  }
  EditorWorker.registerMockRpc(commandMap)

  const result = await getSelections(1)
  expect(result).toStrictEqual(mockSelections)
})
