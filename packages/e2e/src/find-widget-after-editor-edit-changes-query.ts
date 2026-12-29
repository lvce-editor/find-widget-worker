import type { Test } from '@lvce-editor/test-with-playwright'
import { setWorkspacePath } from '../test/SetWorkspacePath.js'

export const name = 'find-widget-after-editor-edit-changes-query'

export const test: Test = async ({ Editor, expect, FileSystem, FindWidget, Locator, Main, Workspace }) => {
  // arrange
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.writeFile(
    `${tmpDir}/file1.txt`,
    `foo bar
foo baz`,
  )
  await setWorkspacePath(Workspace, tmpDir)
  await Main.openUri(`${tmpDir}/file1.txt`)
  await Editor.setSelections(new Uint32Array([0, 0, 0, 0]))
  await Editor.openFindWidget()
  const findWidgetMatchCount = Locator(`.FindWidgetMatchCount`)

  // act
  await FindWidget.setValue('foo')

  // assert
  await expect(findWidgetMatchCount).toHaveText('1 of 2')

  // act - add a match at the end of the file while the widget stays open
  await Editor.setText(`bar
foo bar
foo baz
foo`)
  await FindWidget.setValue('foo')

  // assert - the count includes the added match
  await expect(findWidgetMatchCount).toHaveText('1 of 3')
  await Editor.shouldHaveSelections(new Uint32Array([1, 0, 1, 3]))

  // act - move to the next match of the edited content
  await FindWidget.focusNext()

  // assert
  await expect(findWidgetMatchCount).toHaveText('2 of 3')
  await Editor.shouldHaveSelections(new Uint32Array([2, 0, 2, 3]))

  // act - change the query after the edit
  await FindWidget.setValue('baz')

  // assert
  await expect(findWidgetMatchCount).toHaveText('1 of 1')
  await Editor.shouldHaveSelections(new Uint32Array([2, 4, 2, 7]))
}
