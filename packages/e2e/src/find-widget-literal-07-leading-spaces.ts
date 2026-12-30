import { createFindTest } from '../test/CreateFindWidgetTest.js'

export const name = 'find-widget-literal-07-leading-spaces'
export const test = createFindTest(name, { content: '  indented\nindented\n  indented', matchCount: 2, query: '  indented' })
