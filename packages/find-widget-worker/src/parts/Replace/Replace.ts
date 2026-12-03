import type { FindOptions } from '../FindOptions/FindOptions.ts'
import type { FindWidgetState } from '../FindWidgetState/FindWidgetState.ts'
import { applyEdits } from '../ApplyEdits/ApplyEdits.ts'
import { getEdits } from '../GetEdits/GetEdits.ts'
import { updateAfterReplace } from '../UpdateAfterReplace/UpdateAfterReplace.ts'

export const replace = async (state: FindWidgetState): Promise<FindWidgetState> => {
  const { editorUid, lines, matchCase, matches, matchIndex, matchWholeWord, preserveCase, replacement, useRegularExpression, value } = state
  const options: FindOptions = {
    matchCase,
    matchWholeWord,
    useRegularExpression,
  }
  const edits = getEdits(matches, value, replacement, matchIndex, false, lines, { options, preserveCaseOption: preserveCase })
  await applyEdits(editorUid, edits)
  return updateAfterReplace(state, matchIndex)
}
