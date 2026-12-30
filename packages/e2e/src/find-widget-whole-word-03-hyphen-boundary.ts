import { createFindTest } from '../test/CreateFindWidgetTest.js'

export const name = 'find-widget-whole-word-03-hyphen-boundary'
export const test = createFindTest(name, { content: 'foo foo_bar foo-bar foo', matchCount: 3, query: 'foo', wholeWord: true })
