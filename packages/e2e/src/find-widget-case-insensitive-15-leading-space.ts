import { createFindTest } from '../test/CreateFindWidgetTest.js'

export const name = 'find-widget-case-insensitive-15-leading-space'
export const test = createFindTest(name, { content: ' TODO\n todo\n Todo', matchCount: 3, query: ' todo' })
