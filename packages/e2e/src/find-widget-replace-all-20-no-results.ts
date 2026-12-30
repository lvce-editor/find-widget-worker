import { createReplaceAllTest } from '../test/CreateFindWidgetTest.js'

export const name = 'find-widget-replace-all-20-no-results'
export const test = createReplaceAllTest(name, {
  content: 'alpha beta gamma',
  expectedText: 'alpha beta gamma',
  query: 'missing',
  replacement: 'found',
})
