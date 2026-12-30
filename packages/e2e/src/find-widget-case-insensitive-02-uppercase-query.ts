import { createFindTest } from '../test/CreateFindWidgetTest.js'

export const name = 'find-widget-case-insensitive-02-uppercase-query'
export const test = createFindTest(name, { content: 'beta BETA Beta', matchCount: 3, query: 'BETA' })
