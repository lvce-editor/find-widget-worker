import { createFindTest } from '../test/CreateFindWidgetTest.js'

export const name = 'find-widget-case-insensitive-09-file-extension'
export const test = createFindTest(name, { content: 'README.MD readme.md Readme.md', matchCount: 3, query: 'readme.md' })
