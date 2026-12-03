import type { FindWidgetState } from '../FindWidgetState/FindWidgetState.ts'
import type { RenderCommand } from '../RenderCommand/RenderCommand.ts'
import * as RenderMethod from '../RenderMethod/RenderMethod.ts'

export const renderUid = (oldState: FindWidgetState, newState: FindWidgetState): RenderCommand => {
  const { editorUid, uid } = newState
  return [RenderMethod.SetUid, uid, editorUid]
}
