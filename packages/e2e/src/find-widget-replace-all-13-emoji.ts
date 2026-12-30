import { createReplaceAllTest } from '../test/CreateFindWidgetTest.js'

export const name = 'find-widget-replace-all-13-emoji'
export const test = createReplaceAllTest(name, { content: '😀 smile 😀', expectedText: '🙂 smile 🙂', query: '😀', replacement: '🙂' })
