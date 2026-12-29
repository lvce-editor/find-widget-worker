import type { Test } from '@lvce-editor/test-with-playwright'
import { setWorkspacePath } from '../test/SetWorkspacePath.js'

export const name = 'find-widget-resize'

// Skipped until the integrated app ships the editor-worker fix that commits widget
// command results against the latest editor state. Without it, a close issued while a
// pointer command is still pending can be overwritten and the widget stays visible.
// Enable after the editor-worker and lvce-editor dependency integration is verified.
export const skip = 1

export const test: Test = async ({ Editor, expect, FileSystem, FindWidget, Locator, Main, Workspace }) => {
  // arrange
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.writeFile(
    `${tmpDir}/file1.txt`,
    `content 1
content 2`,
  )
  await setWorkspacePath(Workspace, tmpDir)
  await Main.openUri(`${tmpDir}/file1.txt`)
  await Editor.setSelections(new Uint32Array([0, 0, 0, 7]))
  await Editor.openFindWidget()

  const findWidget = Locator('.FindWidget')
  const resizer = Locator('.FindWidget .Resizer')
  const findWidgetInput = Locator('.FindWidget .MultilineInputBox')
  await expect(findWidget).toBeVisible()
  await expect(findWidget).toHaveCSS('width', '300px')
  await expect(resizer).toBeVisible()
  await expect(findWidgetInput).toBeFocused()

  const dispatchPointer = async (type: 'pointerdown' | 'pointermove' | 'pointerup', clientX: number): Promise<void> => {
    // eslint-disable-next-line @typescript-eslint/no-deprecated -- pointer tracking needs real pointer events; the pinned fixture has no typed pointer command
    await resizer.dispatchEvent(type, {
      bubbles: true,
      buttons: type === 'pointerup' ? 0 : 1,
      clientX,
      clientY: 20,
      isPrimary: true,
      pointerId: 1,
      pointerType: 'mouse',
    } as unknown as string)
  }

  // act - drag the left edge far to the left: the widget widens, bounded by the editor
  await dispatchPointer('pointerdown', 300)
  await dispatchPointer('pointermove', 0)
  await dispatchPointer('pointerup', 0)

  // act - drag the left edge far to the right: the widget narrows but never below its minimum width
  await dispatchPointer('pointerdown', 0)
  await dispatchPointer('pointermove', 10_000)
  await dispatchPointer('pointerup', 10_000)

  // assert - clamped to the minimum width
  await expect(findWidget).toHaveCSS('width', '300px')

  // act - pointer movement after release has no effect
  await dispatchPointer('pointermove', 0)

  // assert - width unchanged after release
  await expect(findWidget).toHaveCSS('width', '300px')

  // assert - the search input keeps its value and focus after resizing
  await expect(findWidgetInput).toHaveValue('content')
  await expect(findWidgetInput).toBeFocused()

  // assert - closing still works after resizing
  await FindWidget.close()
  await expect(findWidget).toBeHidden()
}
