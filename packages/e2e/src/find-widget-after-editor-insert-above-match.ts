import type { Test } from '@lvce-editor/test-with-playwright'
import { setWorkspacePath } from '../test/SetWorkspacePath.js'

export const name = 'find-widget-after-editor-insert-above-match'

export const test: Test = async ({ Editor, expect, FileSystem, FindWidget, Locator, Main, Workspace }) => {
  // arrange
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.writeFile(
    `${tmpDir}/${name}.txt`,
    `alpha
beta target
gamma target`,
  )
  await setWorkspacePath(Workspace, tmpDir)
  await Main.openUri(`${tmpDir}/${name}.txt`)
  await Editor.setSelections(new Uint32Array([0, 0, 0, 0]))
  await Editor.openFindWidget()
  const findWidgetMatchCount = Locator(`.FindWidgetMatchCount`)

  // act
  await FindWidget.setValue('target')

  // assert
  await expect(findWidgetMatchCount).toHaveText('1 of 2')

  // act - insert three lines above the matches while the widget stays open
  await Editor.setText(`one
two
three
alpha
beta target
gamma target`)
  await FindWidget.setValue('target')

  // assert
  await expect(findWidgetMatchCount).toHaveText('1 of 2')

  // act - move to the second match
  await FindWidget.focusNext()

  // assert - the second match is selected on its current row, not the row it had when the widget opened
  await expect(findWidgetMatchCount).toHaveText('2 of 2')
  await Editor.shouldHaveSelections(new Uint32Array([5, 6, 5, 12]))
}
