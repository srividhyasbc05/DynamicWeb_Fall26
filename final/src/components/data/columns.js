import { widgetTypes } from './widgetTypes'

export const columnCount = 4
export const columnIndexes = Array.from({ length: columnCount }, (_, index) => index)
export const columnLabel = (index) => `0${index + 1} / column`

// The one place that decides which column a widget is in. Widgets saved before columns
// existed have no `column`, so they fall back to the column their type used to be fixed to.
export const columnOf = (widget) => {
  const column = widget.column ?? widgetTypes[widget.type]?.defaultColumn ?? 0
  return Math.min(Math.max(column, 0), columnCount - 1)
}
