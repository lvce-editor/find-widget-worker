import type { FindWidgetState } from '../FindWidgetState/FindWidgetState.ts'
import * as FocusSource from '../FocusSource/FocusSource.ts'

export const handleFindWidgetFocus = (state: FindWidgetState, focusKey: number): FindWidgetState => {
  const { focus, focusVersion } = state
  if (!focusKey) {
    return state
  }
  if (focus === focusKey) {
    // A user click on the input that the widget already tracks still has to re-publish the widget's focus context,
    // because the editor may have taken the context while the input was unfocused. Bumping focusVersion makes DiffFocusContext notice.
    return {
      ...state,
      focusSource: FocusSource.User,
      focusVersion: focusVersion + 1,
    }
  }
  return {
    ...state,
    focus: focusKey,
    focusSource: FocusSource.User,
  }
}
