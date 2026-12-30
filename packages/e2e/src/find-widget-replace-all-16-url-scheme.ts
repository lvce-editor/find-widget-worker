import { createReplaceAllTest } from '../test/CreateFindWidgetTest.js'

export const name = 'find-widget-replace-all-16-url-scheme'
export const test = createReplaceAllTest(name, {
  content: 'https://one https://two',
  expectedText: 'secure://one secure://two',
  query: 'https://',
  replacement: 'secure://',
})
