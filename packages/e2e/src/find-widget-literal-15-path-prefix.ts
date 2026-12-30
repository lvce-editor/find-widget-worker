import { createFindTest } from '../test/CreateFindWidgetTest.js'

export const name = 'find-widget-literal-15-path-prefix'
export const test = createFindTest(name, { content: '/src/app.ts\n/src/test.ts\nREADME', matchCount: 2, query: '/src/' })
