import type { StateTuple } from '@lvce-editor/viewlet-registry'
import * as ViewletRegistry from '@lvce-editor/viewlet-registry'
import type { FindWidgetState } from '../FindWidgetState/FindWidgetState.ts'

const registry = ViewletRegistry.create<FindWidgetState>()
const instanceUids = new Map<string, number>()

export const { get, getCommandIds, registerCommands, set, wrapCommand, wrapGetter, wrapSerialCommand } = registry

// The registry types `get` as always defined, but it returns undefined for unknown or disposed uids.
const getStates = (uid: number): StateTuple<FindWidgetState> | undefined => {
  return registry.get(uid)
}

export const clear = (): void => {
  registry.clear()
  instanceUids.clear()
}

export const registerInstance = (instanceId: string, uid: number): void => {
  const previousUid = instanceUids.get(instanceId)
  if (previousUid !== undefined && previousUid !== uid) {
    registry.dispose(previousUid)
  }
  instanceUids.set(instanceId, uid)
}

export const resolveUid = (instanceId: string): number | undefined => {
  return instanceUids.get(instanceId)
}

export const dispose = (uid: number): void => {
  const state = getStates(uid)?.newState
  if (state) {
    const { instanceId } = state
    if (instanceId) {
      instanceUids.delete(instanceId)
    }
  }
  registry.dispose(uid)
}

export const disposeInstance = (instanceId: string): void => {
  const uid = instanceUids.get(instanceId)
  if (uid === undefined) {
    return
  }
  instanceUids.delete(instanceId)
  registry.dispose(uid)
}

export const wrapInstanceCommand = <Args extends readonly unknown[]>(
  fn: (state: FindWidgetState, ...args: Args) => FindWidgetState | Promise<FindWidgetState>,
): ((instanceId: string, ...args: Args) => Promise<void>) => {
  return async (instanceId, ...args): Promise<void> => {
    const uid = instanceUids.get(instanceId)
    if (uid === undefined) {
      return
    }
    const states = getStates(uid)
    if (!states) {
      return
    }
    const newerState = await fn(states.newState, ...args)
    if (states.oldState === newerState || states.newState === newerState || instanceUids.get(instanceId) !== uid) {
      return
    }
    const latest = getStates(uid)
    if (!latest) {
      return
    }
    registry.set(uid, latest.oldState, newerState)
  }
}
