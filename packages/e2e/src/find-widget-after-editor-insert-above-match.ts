import type { Test } from '@lvce-editor/test-with-playwright'
import { setWorkspacePath } from '../test/SetWorkspacePath.js'

export const name = 'find-widget-after-editor-insert-above-match'

export const test: Test = async ({ Editor, expect, FileSystem, FindWidget, Locator, Main, Workspace }) => {
  // arrange
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.writeFile(
    `${tmpDir}/file1.txt`,
    `alpha
beta target
gamma`,
  )
  await setWorkspacePath(Workspace, tmpDir)
  await Main.openUri(`${tmpDir}/file1.txt`)
  await Editor.setSelections(new Uint32Array([0, 0, 0, 0]))
  await Editor.openFindWidget()
  const findWidgetMatchCount = Locator(`.FindWidgetMatchCount`)

  // act
  await FindWidget.setValue('target')

  // assert
  await expect(findWidgetMatchCount).toHaveText('1 of 1')
  await Editor.shouldHaveSelections(new Uint32Array([1, 5, 1, 11]))

  // act - insert three lines above the match while the widget stays open
  await Editor.setText(`one
two
three
alpha
beta target
gamma`)
  await FindWidget.setValue('target')

  // assert - the match is found on its current row, not the row it had when the widget opened
  await expect(findWidgetMatchCount).toHaveText('1 of 1')
  await Editor.shouldHaveSelections(new Uint32Array([4, 5, 4, 11]))
}
