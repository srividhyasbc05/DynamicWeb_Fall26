import { useState } from 'react'
import { useDispatch } from 'react-redux'
import Panel from './Panel'
import { LuBookOpen, LuChartNoAxesColumnIncreasing, LuCheck, LuListTodo, LuPlus, LuTimer, LuType } from 'react-icons/lu'
import { widgetTypes } from './data/widgetTypes'
import { addWidget } from '../features/workspaceSlice'
import { primaryButton, secondaryButton } from './data/ui'


const widgetIcons = {
  list: LuListTodo,
  timer: LuTimer,
  progress: LuChartNoAxesColumnIncreasing,
  text: LuType,
  journal: LuBookOpen,
}

const AddWidgetPanel = ({ onClose }) => {
  const dispatch = useDispatch()
  const [selected, setSelected] = useState('list') // local: nothing is added until confirmed

  const handleAdd = () => {
    dispatch(addWidget({ type: selected }))
    onClose()
  }

  return (
    <Panel icon={LuPlus} title="Add a widget" hint="Choose a widget for your workspace." onClose={onClose}>
      <div className="flex flex-col gap-2">
        {Object.entries(widgetTypes).map(([type, { label }]) => {
          const TypeIcon = widgetIcons[type] ?? LuPlus
          return (
          <button key={type} type="button" aria-pressed={selected === type} onClick={() => setSelected(type)}
            className={`flex cursor-pointer items-center gap-3 rounded-md border px-3 py-2 text-sm ${
              selected === type ? 'border-[#255873] bg-[#e3f1f6]' : 'border-[#cfe0dd]'}`}>
            <TypeIcon />
            <span className="flex-1 text-left">{label}</span>
            {selected === type && <LuCheck />}
          </button>
          )
        })}
      </div>
      <div className="mt-3 flex gap-2 border-t border-[#cfe0dd] pt-3">
        <button type="button" className={secondaryButton} onClick={onClose}>Cancel</button>
        <button type="button" className={`flex-1 ${primaryButton}`} onClick={handleAdd}>
          <LuPlus /> Add {widgetTypes[selected].label.toLowerCase()}
        </button>
      </div>
    </Panel>
  )
}

export default AddWidgetPanel
