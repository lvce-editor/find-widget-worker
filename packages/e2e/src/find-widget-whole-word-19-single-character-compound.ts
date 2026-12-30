import { createFindTest } from '../test/CreateFindWidgetTest.js'

export const name = 'find-widget-whole-word-19-single-character-compound'
export const test = createFindTest(name, { content: 'x x1 1x x-x X', matchCount: 4, query: 'x', wholeWord: true })
