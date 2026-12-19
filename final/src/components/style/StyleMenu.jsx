import ChoiceRow from './ChoiceRow'
import ColorRow from './ColorRow'
import FinishRow from './FinishRow'
import OpacityRow from './OpacityRow'
import { bodyFonts, colorOptions, headingFonts } from '../data/styleOptions'
import { primaryButton, secondaryButton } from '../data/ui'
import { LuCheck } from 'react-icons/lu'

// Changes preview live (they go straight to the store). Cancel puts the old style back.
const StyleMenu = ({ styleSettings, onChange, onCancel, onApply }) => (
  <div>
    <ColorRow label="Widget" colors={colorOptions.widget}
      value={styleSettings.widgetColor} onPick={(c) => onChange('widgetColor', c)} />
    <ColorRow label="Background" colors={colorOptions.page}
      value={styleSettings.pageColor} onPick={(c) => onChange('pageColor', c)} />
    <ColorRow label="Text" colors={colorOptions.text}
      value={styleSettings.textColor} onPick={(c) => onChange('textColor', c)} />

    <div className="mt-3 border-t border-[#cfe0dd] pt-3">
      <FinishRow label="Widget finish" style={styleSettings} onPick={(f) => onChange('widgetFinish', f)} />
      <OpacityRow label="Widget opacity"
        value={styleSettings.widgetOpacity} onPick={(v) => onChange('widgetOpacity', v)} />
      
      <OpacityRow label="Background opacity"
        value={styleSettings.pageOpacity} onPick={(v) => onChange('pageOpacity', v)} />
    </div>

    <div className="sticky -bottom-4 -mx-4 -mb-4 flex gap-2 border-t border-[#cfe0dd] bg-[#fbfffd] px-4 pb-4 pt-3">
      <button type="button" className={secondaryButton} onClick={onCancel}>Cancel</button>
      <button type="button" className={`flex-1 ${primaryButton}`} onClick={onApply}>
        <LuCheck /> Apply to workspace
      </button>
    </div>
  </div>
)

export default StyleMenu
