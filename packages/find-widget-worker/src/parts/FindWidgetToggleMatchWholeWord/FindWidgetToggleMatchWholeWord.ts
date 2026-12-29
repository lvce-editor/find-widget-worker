import { InputSource } from '@lvce-editor/constants'
import type { FindWidgetState } from '../FindWidgetState/FindWidgetState.ts'
import * as RefreshFromEditor from '../RefreshFromEditor/RefreshFromEditor.ts'

export const toggleMatchWholeWord = (state: FindWidgetState): Promise<FindWidgetState> => {
  const { matchWholeWord } = state
  const newState: FindWidgetState = {
    ...state,
    matchWholeWord: !matchWholeWord,
  }
  return RefreshFromEditor.refreshFromEditor(newState, newState.value, InputSource.User)
}
