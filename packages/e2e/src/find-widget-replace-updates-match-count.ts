import type { Test } from '@lvce-editor/test-with-playwright'
import { setWorkspacePath } from '../test/SetWorkspacePath.js'

export const name = 'find-widget-replace-updates-match-count'

export const test: Test = async ({ Editor, expect, FileSystem, FindWidget, Locator, Main, Workspace }) => {
  // arrange
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.writeFile(
    `${tmpDir}/${name}.txt`,
    `foo bar foo
foo baz foo`,
  )
  await setWorkspacePath(Workspace, tmpDir)
  await Main.openUri(`${tmpDir}/${name}.txt`)
  await Editor.setSelections(new Uint32Array([0, 0, 0, 3]))
  await Editor.openFindWidget()
  await FindWidget.setValue(`foo`)
  await FindWidget.toggleReplace()
  await FindWidget.setReplaceValue('replaced')

  const findWidgetMatchCount = Locator(`.FindWidgetMatchCount`)
  await expect(findWidgetMatchCount).toBeVisible()
  await expect(findWidgetMatchCount).toHaveText('1 of 4')

  // act
  await FindWidget.replace()

  // assert
  await expect(findWidgetMatchCount).toHaveText('1 of 3')
  await Editor.shouldHaveText(`replaced bar foo
foo baz foo`)
}
