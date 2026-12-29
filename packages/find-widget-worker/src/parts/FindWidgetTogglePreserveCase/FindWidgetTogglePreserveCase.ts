import { InputSource } from '@lvce-editor/constants'
import type { FindWidgetState } from '../FindWidgetState/FindWidgetState.ts'
import * as RefreshFromEditor from '../RefreshFromEditor/RefreshFromEditor.ts'

export const togglePreserveCase = (state: FindWidgetState): Promise<FindWidgetState> => {
  const { preserveCase } = state
  const newState: FindWidgetState = {
    ...state,
    preserveCase: !preserveCase,
  }
  return RefreshFromEditor.refreshFromEditor(newState, newState.value, InputSource.User)
}
