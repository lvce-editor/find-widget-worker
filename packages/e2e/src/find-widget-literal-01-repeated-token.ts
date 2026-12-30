import { createFindTest } from '../test/CreateFindWidgetTest.js'

export const name = 'find-widget-literal-01-repeated-token'
export const test = createFindTest(name, { content: 'alpha beta alpha\nalpha', matchCount: 3, query: 'alpha' })
