import type { RenderCommand } from '../RenderCommand/RenderCommand.ts'
import * as ApplyRender from '../ApplyRender/ApplyRender.ts'
import * as Diff2 from '../Diff2/Diff2.ts'
import * as FindWidgetStates from '../FindWidgetStates/FindWidgetStates.ts'

export const render2 = (uid: number, diffResult: readonly number[]): readonly RenderCommand[] => {
  const pendingDiffs = [...new Set([...diffResult, ...Diff2.diff2(uid)])]
  const { newState, oldState } = FindWidgetStates.get(uid)
  FindWidgetStates.set(uid, newState, newState)
  const commands = ApplyRender.applyRender(oldState, newState, pendingDiffs)
  return commands
}

export const renderInstance = (instanceId: string, pendingDiffs: readonly number[]): readonly RenderCommand[] => {
  const uid = FindWidgetStates.resolveUid(instanceId)
  if (uid === undefined) {
    return []
  }
  return render2(uid, pendingDiffs)
}
