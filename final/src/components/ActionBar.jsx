import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { changeStyle, revertStyle, saveStyle, selectStyle, selectStyleSaveError } from '../features/appearanceSlice'

import {widgetTypes} from './data/widgetTypes'
import StyleMenu from './style/StyleMenu'
import { LuBookmark, LuPlus, LuSlidersHorizontal } from 'react-icons/lu'

import TemplatePanel from './TemplatePanel'
import AddWidgetPanel from './AddWidgetPanel'
import Panel from './Panel'
import { addWidget } from '../features/workspaceSlice'
import { card } from './data/ui'


const buttons = [
  { name: 'add', Icon: LuPlus, label: 'Add widget' },
  { name: 'style', Icon: LuSlidersHorizontal, label: 'Style settings' },
  { name: 'templates', Icon: LuBookmark, label: 'Info and templates' },
]

const ActionBar = () => {
    //const { addWidget, updateStyle, styleSettings } = useWorkspaceContext()
    //const { addWidget } = useWorkspaceContext()

    const dispatch = useDispatch()
    const styleSettings = useSelector(selectStyle)
    const styleSaveError = useSelector(selectStyleSaveError)


    const [openPanel, setOpenPanel] = useState(null)
    // only one panel can be open at a time

        const [styleBeforeEdit, setStyleBeforeEdit] = useState(null)


    const togglePanel = (name) => {
      if (openPanel === name) {
        setOpenPanel(null)
        return
      }

      if (name === 'style') setStyleBeforeEdit({ ...styleSettings })
      setOpenPanel(name)
    }
    const close = () => setOpenPanel(null)


    return (
    // bottom bar on phones, vertical bar on the right otherwise
    <div className="fixed bottom-4 right-4 z-10 flex flex-col-reverse items-end gap-3 sm:bottom-auto sm:top-44 sm:flex-row-reverse sm:items-start">
      <div className={`flex gap-2 rounded-full bg-white p-2 text-[#17282b] sm:flex-col !rounded-full`}>
        {buttons.map(({ name, Icon, label }) => (
          <button key={name} type="button" aria-label={label} title={label} aria-expanded={openPanel === name}
            onClick={() => togglePanel(name)}
            className={`grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-[#9db7b4] ${
              openPanel === name ? 'bg-[#255873] text-white' : ''}`}>
            <Icon className="h-4 w-4" />
          </button>
        ))}
      </div>

      <div>
        {openPanel === 'add' && <AddWidgetPanel onClose={close} />}
        {openPanel === 'style' && (
          <Panel icon={LuSlidersHorizontal} title="Workspace style" hint="Applies to the whole workspace." onClose={close}>
            <StyleMenu styleSettings={styleSettings}
              onChange={(key, value) => dispatch(changeStyle({ key, value }))}
              onCancel={() => {
                if (styleBeforeEdit) dispatch(revertStyle(styleBeforeEdit))
                close()
              }}
              onApply={() => { dispatch(saveStyle()); close() }} />
          </Panel>
        )}
        {openPanel === 'templates' && <TemplatePanel onClose={close} />}

        {styleSaveError && (
          <p className="mt-2 w-64 rounded bg-red-50 p-2 text-xs text-red-700" role="alert">
            {styleSaveError}
          </p>
        )}
      </div>
    </div>

  )
}

export default ActionBar