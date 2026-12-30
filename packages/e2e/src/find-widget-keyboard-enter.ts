import type { Test } from '@lvce-editor/test-with-playwright'
import { setWorkspacePath } from '../test/SetWorkspacePath.js'

export const name = 'find-widget-keyboard-enter'

export const test: Test = async ({ Editor, expect, FileSystem, KeyBoard, Locator, Main, Workspace }) => {
  // arrange
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.writeFile(
    `${tmpDir}/${name}.txt`,
    `content 1
content 2
content 3`,
  )
  await setWorkspacePath(Workspace, tmpDir)
  await Main.openUri(`${tmpDir}/${name}.txt`)
  await Editor.openFindWidget()

  const findWidgetInput = Locator('.FindWidget [name="search-value"]')
  const findWidgetMatchCount = Locator('.FindWidgetMatchCount')
  await expect(findWidgetInput).toBeFocused()

  // act - update the query several times to exercise widget DOM updates
  // eslint-disable-next-line @typescript-eslint/no-deprecated -- The test wrapper does not expose pressSequentially.
  await findWidgetInput.type('c')
  await expect(findWidgetInput).toBeFocused()
  // eslint-disable-next-line @typescript-eslint/no-deprecated -- The test wrapper does not expose pressSequentially.
  await findWidgetInput.type('co')
  await expect(findWidgetInput).toBeFocused()
  // eslint-disable-next-line @typescript-eslint/no-deprecated -- The test wrapper does not expose pressSequentially.
  await findWidgetInput.type('content')

  // assert
  await expect(findWidgetInput).toBeFocused()
  await expect(findWidgetInput).toHaveValue('content')
  await expect(findWidgetMatchCount).toHaveText('1 of 3')

  // Preserve the input caret while match navigation patches the widget.
  await expect(findWidgetInput).toHaveJSProperty('selectionStart', 7)
  await expect(findWidgetInput).toHaveJSProperty('selectionEnd', 7)

  // act - use the real keyboard path rather than invoking FindWidget.focusNext
  await KeyBoard.press('Enter')

  // assert
  await expect(findWidgetInput).toBeFocused()
  await expect(findWidgetMatchCount).toHaveText('2 of 3')
  await expect(findWidgetInput).toHaveJSProperty('selectionStart', 7)
  await expect(findWidgetInput).toHaveJSProperty('selectionEnd', 7)
  await Editor.shouldHaveSelections(new Uint32Array([1, 0, 1, 7]))
  await Editor.shouldHaveText(`content 1
content 2
content 3`)
}
