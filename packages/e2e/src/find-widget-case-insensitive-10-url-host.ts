import { createFindTest } from '../test/CreateFindWidgetTest.js'

export const name = 'find-widget-case-insensitive-10-url-host'
export const test = createFindTest(name, { content: 'EXAMPLE.COM example.com Example.Com', matchCount: 3, query: 'example.com' })
