import { useState } from 'react'
import { useDispatch } from 'react-redux'
import Panel from './Panel'
import { LuCheck, LuPlus } from 'react-icons/lu'
import { widgetTypes } from './data/widgetTypes'
import { addWidget } from '../features/workspaceSlice'
import { primaryButton, secondaryButton } from './data/ui'
import ColumnPicker from './shared/ColumnPicker'



const AddWidgetPanel = ({ onClose }) => {
  const dispatch = useDispatch()
  const [selected, setSelected] = useState('list') // local: nothing is added until confirmed
  const [chosenColumn, setChosenColumn] = useState(null) // null = "whatever suits this type"
  const column = chosenColumn ?? widgetTypes[selected].defaultColumn // derived, not stored


  const handleAdd = () => {
    dispatch(addWidget({ type: selected, column }))
    onClose()
  }

  return (
    <Panel icon={LuPlus} title="Add a widget" hint="Choose a widget and the column it goes in." onClose={onClose}>
      <div className="flex flex-col gap-2">
        {Object.entries(widgetTypes).map(([type, { label, icon: TypeIcon }]) => (
          <button key={type} type="button" aria-pressed={selected === type} onClick={() => setSelected(type)}
            className={`flex cursor-pointer items-center gap-3 rounded-md border px-3 py-2 text-sm border-[var(--ink)] ${
              selected === type ? 'bg-[color-mix(in_srgb,var(--ink)_15%,var(--paper))]' : 'bg-transparent'}`}
          >
            <TypeIcon />
            <span className="flex-1 text-left">{label}</span>
            {selected === type && <LuCheck />}
          </button>
        ))}
      </div>
      <div className="mt-3 border-t border-[#cfe0dd] pt-3">
        <p className="mb-1 text-xs font-semibold">Add to column</p>
        <ColumnPicker label="Column for the new widget" value={column} onPick={setChosenColumn} />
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
