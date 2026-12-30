import { createFindTest } from '../test/CreateFindWidgetTest.js'

export const name = 'find-widget-navigation-17-previous-punctuation'
export const test = createFindTest(name, { content: 'a+b a+b a-b a+b', matchCount: 3, navigation: { direction: 'previous', steps: 1 }, query: 'a+b' })
