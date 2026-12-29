import { InputSource } from '@lvce-editor/constants'
import type { FindWidgetState } from '../FindWidgetState/FindWidgetState.ts'
import * as RefreshFromEditor from '../RefreshFromEditor/RefreshFromEditor.ts'

export const toggleMatchCase = (state: FindWidgetState): Promise<FindWidgetState> => {
  const { matchCase } = state
  const newState: FindWidgetState = {
    ...state,
    matchCase: !matchCase,
  }
  return RefreshFromEditor.refreshFromEditor(newState, newState.value, InputSource.User)
}
