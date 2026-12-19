// Widget Shell handles what all widgets have in common.
// it will be resposible for the title, styling, and the delete button.

import EditableTitle from './shared/EditableTitle'
import {widgetSurface, toRgba} from './data/styleOptions'

//import useWorkspaceContext from './context/use-workspace-context'

import { LuCheck, LuList, LuPencil, LuTrash2, LuX } from 'react-icons/lu'
import { widgetTypes } from './data/widgetTypes'
import { card, deleteButton, editButton } from './data/ui'


import { useSelector } from 'react-redux'
import { selectStyle } from '../features/appearanceSlice'
import { useDispatch } from 'react-redux'
import { removeWidget, renameWidget } from '../features/workspaceSlice'

const WHITE_CARD = '#fbfffd'


const WidgetShell = ({id, type, title, editing, onEdit, children}) => {
      // const { renameWidget, removeWidget } = useWorkspaceContext()
      const dispatch = useDispatch()
      const styleSettings = useSelector(selectStyle)

     const TypeIcon = widgetTypes[type]?.icon ?? LuList
    const isNote = type === 'text' || type === 'journal'
    // each widget type has its own finish



  return (
        <section style={widgetSurface(styleSettings)} className="min-w-0 rounded-lg p-4">

      <div className="flex min-w-0 items-center gap-1">
        <TypeIcon />
        <EditableTitle value={title} onChange={(newTitle) => dispatch(renameWidget({ id, title: newTitle }))} />
        {onEdit && (
          <button type="button" className={editButton} aria-pressed={editing}
            aria-label={`Edit ${title}`} onClick={onEdit}>
            {editing ? <LuCheck /> : <LuPencil />}
          </button>
        )}
        <button type="button" aria-label={`Remove ${title}`} onClick={() => dispatch(removeWidget(id))}
          className={isNote ? deleteButton : 'grid h-7 w-7 shrink-0 cursor-pointer place-items-center'}>
          {isNote ? <LuTrash2 /> : <LuX />}
        </button>
      </div>

      {/* shell doesn't know what the children are, but it will render them here */}
      {/* the renderer has to pass the children to the shell, and the shell will render them */}
      <div className="mt-4">{children}</div>
    </section>
  )
}

export default WidgetShell