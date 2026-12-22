import { test, expect } from '@jest/globals'
import { findMatches } from '../src/parts/FindMatches/FindMatches.ts'

test('empty search returns empty', () => {
  const lines = ['Hello', 'world']
  const { matches } = findMatches(lines, '', { matchCase: false, matchWholeWord: false, useRegularExpression: false })
  expect(matches).toStrictEqual(new Uint32Array([]))
})

test('case-insensitive literal', () => {
  const lines = ['Hello', 'WORLD', 'hello world']
  const { matches } = findMatches(lines, 'hello', { matchCase: false, matchWholeWord: false, useRegularExpression: false })
  expect(matches).toStrictEqual(new Uint32Array([0, 0, 5, 2, 0, 5]))
})

test('case-sensitive literal', () => {
  const lines = ['Hello', 'hello', 'HELLO']
  const { matches } = findMatches(lines, 'Hello', { matchCase: true, matchWholeWord: false, useRegularExpression: false })
  expect(matches).toStrictEqual(new Uint32Array([0, 0, 5]))
})

test('whole word only', () => {
  const lines = ['foo', 'foobar foo barfoo', 'bar foo']
  const { matches } = findMatches(lines, 'foo', { matchCase: false, matchWholeWord: true, useRegularExpression: false })
  expect(matches).toStrictEqual(new Uint32Array([0, 0, 3, 1, 7, 3, 2, 4, 3]))
})

test('regex search', () => {
  const lines = ['abc123', 'xyz', '123abc123']
  const { matches } = findMatches(lines, '[a-z]+', { matchCase: false, matchWholeWord: false, useRegularExpression: true })
  expect(matches).toStrictEqual(new Uint32Array([0, 0, 3, 1, 0, 3, 2, 3, 3]))
})

test('regex with case sensitive', () => {
  const lines = ['AbC', 'abc ABC']
  const { matches } = findMatches(lines, 'abc', { matchCase: true, matchWholeWord: false, useRegularExpression: true })
  expect(matches).toStrictEqual(new Uint32Array([1, 0, 3]))
})

test('regex with whole word', () => {
  const lines = ['foo', 'foobar foo barfoo']
  const { matches } = findMatches(lines, 'fo+', { matchCase: false, matchWholeWord: true, useRegularExpression: true })
  expect(matches).toStrictEqual(new Uint32Array([0, 0, 3, 1, 7, 3]))
})
