import { InputSource } from '@lvce-editor/constants'
import type { FindWidgetState } from '../FindWidgetState/FindWidgetState.ts'
import * as RefreshFromEditor from '../RefreshFromEditor/RefreshFromEditor.ts'

export const toggleUseRegularExpression = (state: FindWidgetState): Promise<FindWidgetState> => {
  const { useRegularExpression } = state
  const newState: FindWidgetState = {
    ...state,
    useRegularExpression: !useRegularExpression,
  }
  return RefreshFromEditor.refreshFromEditor(newState, newState.value, InputSource.User)
}
