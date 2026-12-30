import type { Test } from '@lvce-editor/test-with-playwright'
import { setWorkspacePath } from '../test/SetWorkspacePath.js'

export const name = 'find-widget-toggle-match-case-off'

export const test: Test = async ({ Editor, expect, FileSystem, FindWidget, Locator, Main, Workspace }) => {
  // arrange
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.writeFile(
    `${tmpDir}/${name}.txt`,
    `Content 1
content 2
CONTENT 3`,
  )
  await setWorkspacePath(Workspace, tmpDir)
  await Main.openUri(`${tmpDir}/${name}.txt`)
  await Editor.setSelections(new Uint32Array([0, 0, 0, 7]))
  await Editor.openFindWidget()
  await FindWidget.setValue(`content`)

  const findWidgetMatchCount = Locator(`.FindWidgetMatchCount`)
  const matchCaseButton = Locator(`.SearchFieldButton[name="MatchCase"]`)

  // assert - initially case insensitive, should find all 3
  await expect(findWidgetMatchCount).toHaveText('1 of 3')
  await expect(matchCaseButton).toHaveAttribute(`aria-checked`, 'false')

  // act - enable match case
  await FindWidget.toggleMatchCase()

  // assert - case sensitive, should find only lowercase 'content'
  await expect(matchCaseButton).toHaveAttribute(`aria-checked`, 'true')
  await expect(findWidgetMatchCount).toHaveText('1 of 1')

  // act - disable match case again
  await FindWidget.toggleMatchCase()

  // assert - back to case insensitive, should find all 3 again
  await expect(matchCaseButton).toHaveAttribute(`aria-checked`, 'false')
  await expect(findWidgetMatchCount).toHaveText('1 of 3')
}
