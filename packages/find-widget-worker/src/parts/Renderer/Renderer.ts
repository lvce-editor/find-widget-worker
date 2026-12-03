import type { FindWidgetState } from '../FindWidgetState/FindWidgetState.ts'
import type { RenderCommand } from '../RenderCommand/RenderCommand.ts'

export interface Renderer {
  (oldState: FindWidgetState, newState: FindWidgetState): RenderCommand
}
