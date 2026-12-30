import { createFindTest } from '../test/CreateFindWidgetTest.js'

export const name = 'find-widget-case-insensitive-20-query-fragment'
export const test = createFindTest(name, { content: 'Searchable SEARCHABLE searchable', matchCount: 3, query: 'arch' })
