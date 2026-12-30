import { setWorkspacePath } from './SetWorkspacePath.js'

// Each test uses its own file, because the editor restores the find widget state per file
// and with --reuse-page the state of a shared file would leak into the next test.

/** @typedef {import('@lvce-editor/test-with-playwright').Test} Test */

/**
 * @typedef {object} FindOptions
 * @property {string} content
 * @property {boolean} [matchCase]
 * @property {number} matchCount
 * @property {{ direction: 'next' | 'previous', steps: number }} [navigation]
 * @property {string} query
 * @property {boolean} [wholeWord]
 */

/**
 * @typedef {object} ReplaceAllOptions
 * @property {string} content
 * @property {string} expectedText
 * @property {string} query
 * @property {string} replacement
 */

/**
 * @param {number} index
 * @param {number} count
 * @returns {string}
 */
const getMatchCountText = (index, count) => {
  return count === 0 ? 'No Results' : `${index} of ${count}`
}

/**
 * @param {'next' | 'previous'} direction
 * @param {number} steps
 * @param {number} count
 * @returns {number}
 */
const getNavigationIndex = (direction, steps, count) => {
  const offset = direction === 'next' ? steps : -steps
  return (((offset % count) + count) % count) + 1
}

/**
 * @param {string} name
 * @param {FindOptions} options
 * @returns {Test}
 */
export const createFindTest = (name, options) => {
  return async ({ FileSystem, Workspace, Main, Editor, Locator, expect, FindWidget }) => {
    const tmpDir = await FileSystem.getTmpDir()
    await FileSystem.writeFile(`${tmpDir}/${name}.txt`, options.content)
    await setWorkspacePath(Workspace, tmpDir)
    await Main.openUri(`${tmpDir}/${name}.txt`)
    await Editor.setSelections(new Uint32Array([0, 0, 0, 0]))
    await Editor.openFindWidget()

    if (options.matchCase) {
      await FindWidget.toggleMatchCase()
    }
    if (options.wholeWord) {
      await FindWidget.toggleMatchWholeWord()
    }
    await FindWidget.setValue(options.query)

    const matchCount = Locator('.FindWidgetMatchCount')
    await expect(matchCount).toBeVisible()
    await expect(matchCount).toHaveText(getMatchCountText(1, options.matchCount))

    if (options.navigation) {
      for (let i = 0; i < options.navigation.steps; i++) {
        if (options.navigation.direction === 'next') {
          await FindWidget.focusNext()
        } else {
          await FindWidget.focusPrevious()
        }
      }
      const index = getNavigationIndex(options.navigation.direction, options.navigation.steps, options.matchCount)
      await expect(matchCount).toHaveText(getMatchCountText(index, options.matchCount))
    }
  }
}

/**
 * @param {string} name
 * @param {ReplaceAllOptions} options
 * @returns {Test}
 */
export const createReplaceAllTest = (name, options) => {
  return async ({ FileSystem, Workspace, Main, Editor, Locator, expect, FindWidget }) => {
    const tmpDir = await FileSystem.getTmpDir()
    await FileSystem.writeFile(`${tmpDir}/${name}.txt`, options.content)
    await setWorkspacePath(Workspace, tmpDir)
    await Main.openUri(`${tmpDir}/${name}.txt`)
    await Editor.setSelections(new Uint32Array([0, 0, 0, 0]))
    await Editor.openFindWidget()
    await FindWidget.setValue(options.query)
    await FindWidget.toggleReplace()
    await FindWidget.setReplaceValue(options.replacement)

    await FindWidget.replaceAll()

    await Editor.shouldHaveText(options.expectedText)
    const matchCount = Locator('.FindWidgetMatchCount')
    await expect(matchCount).toHaveText('No Results')
  }
}
