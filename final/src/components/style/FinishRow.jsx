import { finishOptions, widgetSurface } from '../data/styleOptions'

// One small preview per finish, drawn with the same function the widgets use,
// so the preview cannot disagree with the real thing.
const FinishRow = ({ label, style, onPick }) => (
  <div className="mb-3">
    <p className="mb-1 text-xs font-semibold">{label}</p>
    <div role="group" aria-label={label} className="grid grid-cols-5 gap-1">
      {Object.entries(finishOptions).map(([key, name]) => {
        const { backgroundColor, border, boxShadow } = widgetSurface({ ...style, widgetFinish: key, widgetOpacity: 1 })
        const selected = style.widgetFinish === key
        return (
          <button key={key} type="button" aria-pressed={selected} aria-label={`Finish ${name}`} onClick={() => onPick(key)}
            className={`flex cursor-pointer flex-col items-center gap-1 rounded-md p-1 text-[10px] ${selected? 'bg-[color-mix(in_srgb,var(--ink)_15%,var(--ink)_15%)]' : 'bg-transparent'}`}>
            <span className="h-4 w-full rounded-sm" style={{ backgroundColor, border: border.replace(/\d+px/, '1px'), boxShadow }} />
            {name}
          </button>
        )
      })}
    </div>
  </div>
)

export default FinishRow
