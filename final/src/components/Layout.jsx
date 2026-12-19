import WidgetRenderer from './WidgetRender'
import { useSelector } from 'react-redux'
import { selectStyle } from '../features/appearanceSlice'


// the ORDER of this array is the left-to-right order of the columns
const columns = [['list'], ['timer'], ['progress'], ['text', 'journal']]

const Layout = ({ widgets, styleSettings, onTitleChange, onRemove }) => {
  const { textColor } = useSelector(selectStyle)

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {columns.map((types, index) => {
        const columnWidgets = widgets.filter((widget) => types.includes(widget.type))

        return (
          // empty columns keep their place on wide screens and collapse on small ones
          <div key={types[0]} className={`min-w-0 flex-col gap-4 ${columnWidgets.length ? 'flex' : 'hidden xl:flex'}`}>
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