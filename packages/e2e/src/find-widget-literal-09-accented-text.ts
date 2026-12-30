import { createFindTest } from '../test/CreateFindWidgetTest.js'

export const name = 'find-widget-literal-09-accented-text'
export const test = createFindTest(name, { content: 'café cafe CAFÉ café', matchCount: 3, query: 'café' })
