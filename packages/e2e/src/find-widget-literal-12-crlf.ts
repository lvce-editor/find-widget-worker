import { createFindTest } from '../test/CreateFindWidgetTest.js'

export const name = 'find-widget-literal-12-crlf'
export const test = createFindTest(name, { content: 'one\r\ntwo\r\none', matchCount: 2, query: 'one' })
