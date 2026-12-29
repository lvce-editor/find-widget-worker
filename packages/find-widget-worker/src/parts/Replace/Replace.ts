import type { FindOptions } from '../FindOptions/FindOptions.ts'
import type { FindWidgetState } from '../FindWidgetState/FindWidgetState.ts'
import { applyEdits } from '../ApplyEdits/ApplyEdits.ts'
import { getEdits } from '../GetEdits/GetEdits.ts'
import { updateAfterReplace } from '../UpdateAfterReplace/UpdateAfterReplace.ts'

export const replace = async (state: FindWidgetState): Promise<FindWidgetState> => {
  const { editorUid, matchCase, matchIndex, matchWholeWord, preserveCase, replacement, useRegularExpression, value } = state
  const options: FindOptions = {
    matchCase,
    matchWholeWord,
    useRegularExpression,
  }
  // Edit the matches of the editor's current content, not the copy saved when the widget opened.
  const current = await updateAfterReplace(state, matchIndex)
  const edits = getEdits(current.matches, value, replacement, current.matchIndex, false, current.lines, {
    options,
    preserveCaseOption: preserveCase,
  })
  await applyEdits(editorUid, edits)
  return updateAfterReplace(state, current.matchIndex)
}
