import type { FindWidgetState } from '../FindWidgetState/FindWidgetState.ts'
import * as FindWidgetRefresh from '../FindWidgetRefresh/FindWidgetRefresh.ts'
import { getLines } from '../GetLines/GetLines.ts'

// The editor can change while the widget is open, so matches must come from its current lines,
// not the copy saved when the widget opened. Commands are serialized per widget, so `state` is the
// latest committed state when this starts.
export const refreshFromEditor = async (state: FindWidgetState, value: string | undefined, inputSource: number): Promise<FindWidgetState> => {
  const { editorUid } = state
  const lines = await getLines(editorUid)
  // eslint-disable-next-line virtual-dom/no-stale-state-after-await -- serialized commands start from the latest committed state
  return FindWidgetRefresh.refresh({ ...state, lines }, value, inputSource)
}
