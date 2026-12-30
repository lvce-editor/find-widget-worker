import type { Test } from '@lvce-editor/test-with-playwright'
import { setWorkspacePath } from '../test/SetWorkspacePath.js'

export const name = 'find-widget-unicode-search'

export const test: Test = async ({ Editor, expect, FileSystem, FindWidget, Locator, Main, Workspace }) => {
  // arrange
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.writeFile(
    `${tmpDir}/${name}.txt`,
    `Hello 世界
こんにちは world
🎉 celebration 🎉
café résumé naïve`,
  )
  await setWorkspacePath(Workspace, tmpDir)
  await Main.openUri(`${tmpDir}/${name}.txt`)
  await Editor.setSelections(new Uint32Array([0, 0, 0, 0]))
  await Editor.openFindWidget()

  // act - search for Chinese characters
  await FindWidget.setValue('世界')

  // assert
  const findWidgetMatchCount = Locator(`.FindWidgetMatchCount`)
  await expect(findWidgetMatchCount).toBeVisible()
  await expect(findWidgetMatchCount).toHaveText('1 of 1')

  // act - search for Japanese characters
  await FindWidget.setValue('こんにちは')

  // assert
  await expect(findWidgetMatchCount).toHaveText('1 of 1')

  // act - search for emoji
  await FindWidget.setValue('🎉')

  // assert
  await expect(findWidgetMatchCount).toHaveText('1 of 2')

  // act - search for accented characters
  await FindWidget.setValue('café')

  // assert
  await expect(findWidgetMatchCount).toHaveText('1 of 1')
}
