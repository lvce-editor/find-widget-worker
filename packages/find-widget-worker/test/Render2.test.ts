import { beforeEach, test, expect } from '@jest/globals'
import type { FindWidgetState } from '../src/parts/FindWidgetState/FindWidgetState.ts'
import * as CreateDefaultState from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as DiffType from '../src/parts/DiffType/DiffType.ts'
import * as FindWidgetStates from '../src/parts/FindWidgetStates/FindWidgetStates.ts'
import * as Render2 from '../src/parts/Render2/Render2.ts'

beforeEach(() => {
  FindWidgetStates.clear()
})

test('render2 should return commands', () => {
  const uid: number = 1
  const oldState: FindWidgetState = CreateDefaultState.createDefaultState()
  const newState: FindWidgetState = { ...oldState, value: 'test' }
  FindWidgetStates.set(uid, oldState, newState)
  const diffResult: readonly number[] = [DiffType.RenderContent]
  const result: readonly unknown[] = Render2.render2(uid, diffResult)
  expect(Array.isArray(result)).toBe(true)
})

test('renderInstance should return an empty result for an unknown instance', () => {
  expect(Render2.renderInstance('unknown', [])).toStrictEqual([])
})

test('renderInstance should render a registered instance', () => {
  const uid = 2
  const instanceId = 'editor:render:find'
  const state = CreateDefaultState.createDefaultState()
  FindWidgetStates.set(uid, state, state)
  FindWidgetStates.registerInstance(instanceId, uid)

  expect(Render2.renderInstance(instanceId, [])).toStrictEqual([])
})

test('render2 renders state changes made after the caller computed its diff', () => {
  const uid = 3
  const oldState = CreateDefaultState.createDefaultState()
  FindWidgetStates.set(uid, oldState, { ...oldState, value: 'test' })

  expect(Render2.render2(uid, []).length).toBeGreaterThan(0)
})
