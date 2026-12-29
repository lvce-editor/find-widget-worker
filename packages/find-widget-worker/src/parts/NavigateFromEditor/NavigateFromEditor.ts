import type { FindWidgetState } from '../FindWidgetState/FindWidgetState.ts'
import * as FindWidgetFocusIndex from '../FindWidgetFocusIndex/FindWidgetFocusIndex.ts'
import { updateAfterReplace } from '../UpdateAfterReplace/UpdateAfterReplace.ts'

// Recompute matches from the editor's current lines before moving, so navigation never uses stale matches.
export const focusNext = async (state: FindWidgetState): Promise<FindWidgetState> => {
  const { matchIndex } = state
  const current = await updateAfterReplace(state, matchIndex)
  return FindWidgetFocusIndex.focusNext(current)
}

export const focusPrevious = async (state: FindWidgetState): Promise<FindWidgetState> => {
  const { matchIndex } = state
  const current = await updateAfterReplace(state, matchIndex)
  return FindWidgetFocusIndex.focusPrevious(current)
}
