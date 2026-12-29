import type { FindWidgetState } from '../FindWidgetState/FindWidgetState.ts'

interface NewCoordinates {
  readonly newWidth: number
  readonly newX: number
}

// The right edge is the anchor: dragging left widens the widget, dragging right narrows it.
// The width is clamped between minWidth and the space up to the editor's left edge,
// and x is always derived from the right edge so the widget never shifts sideways.
const getNewCoordinates = (oldWidth: number, oldX: number, eventX: number, minWidth: number, editorX: number): NewCoordinates => {
  const rightEdge = oldX + oldWidth
  const maxWidth = Math.max(minWidth, rightEdge - editorX)
  const newWidth = Math.min(Math.max(rightEdge - eventX, minWidth), maxWidth)
  return {
    newWidth,
    newX: rightEdge - newWidth,
  }
}

export const handleResizerPointerMove = async (state: FindWidgetState, eventX: number, eventY: number): Promise<FindWidgetState> => {
  const { editorX, minWidth, resizerPointerDown, width, x } = state
  if (!resizerPointerDown) {
    return state
  }
  const { newWidth, newX } = getNewCoordinates(width, x, eventX, minWidth, editorX)
  return {
    ...state,
    width: newWidth,
    x: newX,
  }
}
