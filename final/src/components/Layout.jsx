import WidgetRenderer from './WidgetRender'
import { useSelector } from 'react-redux'
import { selectStyle } from '../features/appearanceSlice'
import { columnIndexes, columnLabel, columnOf } from './data/columns'



const Layout = ({ widgets, styleSettings, onTitleChange, onRemove }) => {
  const { textColor } = useSelector(selectStyle)

  if (widgets.length === 0) {
    return (
      <div className="mt-10 max-w-md rounded-lg border-2 border-dashed border-current p-6" style={{ color: textColor }}>
        <p className="font-heading text-xl font-bold">Your workspace is empty.</p>
        <p className="mt-1 text-sm opacity-80">Press + in the toolbar to add a list, timer, note or progress tracker, and choose which column it goes in.</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {columnIndexes.map((index) => {
        // the widgets array keeps its order; a column just shows its own widgets
        const columnWidgets = widgets.filter((widget) => columnOf(widget) === index)

        return (
          // empty columns keep their place on wide screens and collapse on small ones
          <div key={index} className={`min-w-0 flex-col gap-4 ${columnWidgets.length ? 'flex' : 'hidden xl:flex'}`}>
            {columnWidgets.length === 0 && (
              <p className="rounded-lg border-2 border-dashed border-current p-4 text-sm opacity-50" style={{ color: textColor }}>
                Nothing here yet.
              </p>
            )}
            {columnWidgets.map((widget) => (
              <WidgetRenderer key={widget.id} widget={widget} />
            ))}
          </div>
        )
      })}
    </div>
  )
}

export default Layout