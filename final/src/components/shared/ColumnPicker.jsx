import { columnIndexes } from '../data/columns'

// Four numbered buttons. Used when adding a widget and when moving one,
// so there is a single place that draws "pick a column".
const ColumnPicker = ({ label, value, onPick }) => (
  // onPick is called with the index of the column that was picked. 
  // value is the currently selected column index.
  // onPick is a prop that is read from the parent component, and is called when a column button is clicked.
  <div role="group" aria-label={label} className="flex gap-1">
    {columnIndexes.map((index) => (
      <button key={index} type="button" aria-label={`Column ${index + 1}`} aria-pressed={value === index}
        onClick={() => onPick(index)}
        className={`h-8 flex-1 cursor-pointer rounded-md border border-current text-sm font-semibold ${
          value === index ? 'bg-[var(--ink)] text-[var(--paper)]' : ''}`}>
        {index + 1}
      </button>
    ))}
  </div>
)

export default ColumnPicker
