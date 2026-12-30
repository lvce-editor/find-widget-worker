import { createFindTest } from '../test/CreateFindWidgetTest.js'

export const name = 'find-widget-case-insensitive-11-prefix'
export const test = createFindTest(name, { content: 'PREFIXED prefixed PreFixed', matchCount: 3, query: 'prefix' })
