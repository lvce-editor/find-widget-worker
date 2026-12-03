import { expect, test } from '@jest/globals'
import { getEdits } from '../src/parts/GetEdits/GetEdits.ts'

test.each([
  { expected: 'WORLD', line: 'HELLO world', preserve: true },
  { expected: 'world', line: 'hello world', preserve: true },
  { expected: 'World', line: 'Hello world', preserve: true },
  { expected: 'world', line: 'HELLO world', preserve: false },
] as const)('getEdits for $line with preserve case $preserve', ({ expected, line, preserve }) => {
  const matches = new Uint32Array([0, 0, 5])
  const edits = getEdits(matches, 'hello', 'world', 0, false, [line], { preserveCaseOption: preserve })
  expect(edits).toHaveLength(1)
  expect(edits[0].inserted).toBe(expected)
})

test('getEdits - preserve case with replaceAll', () => {
  const matches = new Uint32Array([0, 0, 5, 0, 6, 5]) // row 0, columns 0 and 6, length 5 each
  const value = 'hello'
  const replacement = 'world'
  const lines = ['HELLO hello']

  const edits = getEdits(matches, value, replacement, 0, true, lines, { preserveCaseOption: true })

  expect(edits).toHaveLength(2)
  expect(edits[0].inserted).toBe('world')
  expect(edits[1].inserted).toBe('WORLD')
})

test('getEdits - preserve case with mixed case patterns', () => {
  const matches = new Uint32Array([0, 0, 5, 0, 6, 5, 0, 12, 5]) // row 0, columns 0, 6, and 12, length 5 each
  const value = 'hello'
  const replacement = 'world'
  const lines = ['HELLO Hello hello']

  const edits = getEdits(matches, value, replacement, 0, true, lines, { preserveCaseOption: true })

  expect(edits).toHaveLength(3)
  expect(edits[0].inserted).toBe('world')
  expect(edits[1].inserted).toBe('World')
  expect(edits[2].inserted).toBe('WORLD')
})
