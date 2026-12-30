import { createFindTest } from '../test/CreateFindWidgetTest.js'

export const name = 'find-widget-case-insensitive-08-with-digits'
export const test = createFindTest(name, { content: 'ITEM42 item42 Item42', matchCount: 3, query: 'item42' })
