import { createFindTest } from '../test/CreateFindWidgetTest.js'

export const name = 'find-widget-literal-13-tabs'
export const test = createFindTest(name, { content: 'a\tb\ta\tb', matchCount: 3, query: '\t' })
