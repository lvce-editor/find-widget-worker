import { expect, test } from '@jest/globals'
import { preserveCase } from '../src/parts/PreserveCase/PreserveCase.ts'

test.each([
  { expected: 'WORLD', name: 'all uppercase', original: 'HELLO', replacement: 'world' },
  { expected: 'world', name: 'all lowercase', original: 'hello', replacement: 'world' },
  { expected: 'World', name: 'PascalCase', original: 'Hello', replacement: 'world' },
  { expected: 'world', name: 'camelCase', original: 'helloWorld', replacement: 'world' },
  { expected: 'World', name: 'mixed case', original: 'HeLLo', replacement: 'world' },
  { expected: 'world', name: 'empty original text', original: '', replacement: 'world' },
  { expected: '', name: 'empty replacement text', original: 'HELLO', replacement: '' },
  { expected: 'Test', name: 'complex PascalCase', original: 'HelloWorld', replacement: 'test' },
  { expected: 'test', name: 'complex camelCase', original: 'helloWorld', replacement: 'test' },
  { expected: 'WORLD', name: 'single character uppercase', original: 'H', replacement: 'world' },
  { expected: 'world', name: 'single character lowercase', original: 'h', replacement: 'world' },
  { expected: 'world', name: 'starts with non-alphabetic character', original: '123abc', replacement: 'world' },
] as const)('preserveCase - $name', ({ expected, original, replacement }) => {
  expect(preserveCase(original, replacement)).toBe(expected)
})
