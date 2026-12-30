import type { Test } from '@lvce-editor/test-with-playwright'
import { setWorkspacePath } from '../test/SetWorkspacePath.js'

export const name = 'find-widget-resize'

export const test: Test = async ({ Command, Editor, expect, FileSystem, FindWidget, Locator, Main, Workspace }) => {
  // arrange
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.writeFile(
    `${tmpDir}/${name}.txt`,
    `content 1
content 2`,
  )
  await setWorkspacePath(Workspace, tmpDir)
  await Main.openUri(`${tmpDir}/${name}.txt`)
  await Editor.setSelections(new Uint32Array([0, 0, 0, 7]))
  await Editor.openFindWidget()

  const findWidget = Locator('.FindWidget')
  const resizer = Locator('.FindWidget .Resizer')
  const findWidgetInput = Locator('.FindWidget .MultilineInputBox')
  await expect(findWidget).toBeVisible()
  await expect(findWidget).toHaveCSS('left', '672px')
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

  // Firefox has no active pointer for synthetic events, so real pointer capture throws
  await Command.execute('PointerCapture.mock')

  // act - drag the left edge to the left
  await dispatchPointer('pointerdown', 672)
  await dispatchPointer('pointermove', 572)

  // assert - the widget widens and its right edge stays in place
  await expect(findWidget).toHaveCSS('left', '572px')
  await expect(findWidget).toHaveCSS('width', '400px')

  // act - drag beyond the left edge of the editor
  await dispatchPointer('pointermove', -100)
  await dispatchPointer('pointerup', -100)

  // assert - clamped to the editor
  await expect(findWidget).toHaveCSS('left', '0px')
  await expect(findWidget).toHaveCSS('width', '972px')

  // act - drag the left edge far to the right: the widget narrows but never below its minimum width
  await dispatchPointer('pointerdown', 0)
  await dispatchPointer('pointermove', 10_000)
  await dispatchPointer('pointerup', 10_000)

  // assert - clamped to the minimum width
  await expect(findWidget).toHaveCSS('left', '672px')
  await expect(findWidget).toHaveCSS('width', '300px')

  // act - pointer movement after release has no effect
  await dispatchPointer('pointermove', 0)

  // assert - width unchanged after release
  await expect(findWidget).toHaveCSS('width', '300px')

  await Command.execute('PointerCapture.unmock')

  // assert - the search input keeps its value and focus after resizing
  await expect(findWidgetInput).toHaveValue('content')
  await expect(findWidgetInput).toBeFocused()

  // assert - closing still works after resizing
  await FindWidget.close()
  await expect(findWidget).toBeHidden()
}
