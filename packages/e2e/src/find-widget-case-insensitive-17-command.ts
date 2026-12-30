import { createFindTest } from '../test/CreateFindWidgetTest.js'

export const name = 'find-widget-case-insensitive-17-command'
export const test = createFindTest(name, { content: 'npm TEST npm test NPM TEST', matchCount: 3, query: 'npm test' })
