// Widget Shell handles what all widgets have in common.
// it will be resposible for the title, styling, and the delete button.

import { useState } from 'react'

import EditableTitle from './shared/EditableTitle'
import {widgetSurface} from './data/styleOptions'

//import useWorkspaceContext from './context/use-workspace-context'

import { LuCheck, LuColumns3, LuList, LuPencil, LuTrash2, LuX } from 'react-icons/lu'
import { widgetTypes } from './data/widgetTypes'
import { deleteButton, editButton } from './data/ui'


import { useSelector } from 'react-redux'
import { selectStyle } from '../features/appearanceSlice'
import { useDispatch } from 'react-redux'
import { moveWidget, removeWidget, renameWidget } from '../features/workspaceSlice'

import ColumnPicker from './shared/ColumnPicker'




const WidgetShell = ({id, type, column, title, editing, onEdit, children}) => {
      const [moving, setMoving] = useState(false) // local: only the shell cares
      const dispatch = useDispatch()
      const styleSettings = useSelector(selectStyle)

  const TypeIcon = widgetTypes[type]?.icon ?? LuList
  const isNote = type === 'text' || type === 'journal'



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
        <button type="button" aria-label={`Move ${title}`} aria-expanded={moving} title="Move to another column"
          className="grid h-7 w-7 shrink-0 cursor-pointer place-items-center" onClick={() => setMoving(!moving)}>
          <LuColumns3 />
        </button>
        <button type="button" aria-label={`Remove ${title}`} onClick={() => dispatch(removeWidget(id))}
          className={isNote ? deleteButton : 'grid h-7 w-7 shrink-0 cursor-pointer place-items-center'}>
          {isNote ? <LuTrash2 /> : <LuX />}
        </button>
      </div>

      {moving && (
        <div className="mt-2">
          <ColumnPicker label={`Column for ${title}`} value={column}
            onPick={(next) => { dispatch(moveWidget({ id, column: next })); setMoving(false) }} />
        </div>
      )}

      {/* shell doesn't know what the children are, but it will render them here */}
      {/* the renderer has to pass the children to the shell, and the shell will render them */}
      <div className="mt-4">{children}</div>
    </section>
  )
}

export default WidgetShell