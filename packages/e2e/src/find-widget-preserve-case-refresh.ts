import type { Test } from '@lvce-editor/test-with-playwright'
import { setWorkspacePath } from '../test/SetWorkspacePath.js'

export const name = 'find-widget-preserve-case-refresh'

export const test: Test = async ({ Editor, expect, FileSystem, FindWidget, Locator, Main, Workspace }) => {
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.writeFile(`${tmpDir}/${name}.txt`, 'foo foo foo')
  await setWorkspacePath(Workspace, tmpDir)
  await Main.openUri(`${tmpDir}/${name}.txt`)
  await Editor.setSelections(new Uint32Array([0, 0, 0, 0]))
  await Editor.openFindWidget()
  await FindWidget.setValue('foo')

  const matchCount = Locator('.FindWidgetMatchCount')
  await expect(matchCount).toHaveText('1 of 3')

  await FindWidget.focusNext()
  await expect(matchCount).toHaveText('2 of 3')
  await FindWidget.togglePreserveCase()
  await expect(matchCount).toHaveText('1 of 3')

  await FindWidget.focusNext()
  await expect(matchCount).toHaveText('2 of 3')
  await FindWidget.togglePreserveCase()
  await expect(matchCount).toHaveText('1 of 3')
}
