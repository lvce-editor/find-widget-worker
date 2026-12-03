import type { Test } from '@lvce-editor/test-with-playwright'
import { setWorkspacePath } from '../test/SetWorkspacePath.js'

export const name = 'find-widget-focus-navigation-collapsed-no-results-backward'

// Requires an integrated editor document with the Find widget and its live match state.
export const skip = 1

export const test: Test = async ({ Editor, expect, FileSystem, FindWidget, Locator, Main, Workspace }) => {
  // arrange
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.writeFile(`${tmpDir}/file1.txt`, ``)
  await setWorkspacePath(Workspace, tmpDir)
  await Main.openUri(`${tmpDir}/file1.txt`)
  await Editor.setSelections(new Uint32Array([0, 0, 0, 0]))

  // act
  await Editor.openFindWidget()

  // assert
  const findWidgetInput = Locator('.FindWidget .MultilineInputBox')
  await expect(findWidgetInput).toBeVisible()
  await expect(findWidgetInput).toHaveValue('')
  await expect(findWidgetInput).toBeFocused()

  // act
  await FindWidget.focusNextElement()

  // assert
  const matchCaseButton = Locator(`.SearchFieldButton[name="MatchCase"]`)
  await expect(matchCaseButton).toBeFocused()

  // act
  await FindWidget.focusNextElement()

  // assert
  const matchWholeWordButton = Locator(`.SearchFieldButton[name="MatchWholeWord"]`)
  await expect(matchWholeWordButton).toBeFocused()

  // act
  await FindWidget.focusNextElement()

  // assert
  const useRegularExpressionButton = Locator(`.SearchFieldButton[name="UseRegularExpression"]`)
  await expect(useRegularExpressionButton).toBeFocused()

  // act
  await FindWidget.focusNextElement()

  // assert
  const closeButton = Locator(`.IconButton[name="Close"]`)
  await expect(closeButton).toBeFocused()
}
