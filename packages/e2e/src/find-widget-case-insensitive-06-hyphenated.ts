import { createFindTest } from '../test/CreateFindWidgetTest.js'

export const name = 'find-widget-case-insensitive-06-hyphenated'
export const test = createFindTest(name, { content: 'CASE-SENSITIVE case-sensitive Case-Sensitive', matchCount: 3, query: 'case-sensitive' })
