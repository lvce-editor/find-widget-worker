import { createFindTest } from '../test/CreateFindWidgetTest.js'

export const name = 'find-widget-navigation-08-next-four-matches'
export const test = createFindTest(name, { content: 'aa aa aa aa', matchCount: 4, navigation: { direction: 'next', steps: 3 }, query: 'aa' })
