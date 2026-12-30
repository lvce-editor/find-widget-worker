import { createReplaceAllTest } from '../test/CreateFindWidgetTest.js'

export const name = 'find-widget-replace-all-15-tabs'
export const test = createReplaceAllTest(name, { content: 'a\tb\tc', expectedText: 'a  b  c', query: '\t', replacement: '  ' })
