import { LuCheck } from 'react-icons/lu'

const ColorRow = ({ label, colors, value, onPick }) => (
  <div className="mb-2">
    <p className="mb-1 text-xs font-semibold">{label}</p>
    <div className="flex flex-wrap gap-2">
      {colors.map((color) => (
        <button
          key={color}
          type="button"
          aria-label={`${label} ${color}`}
          aria-pressed={value === color}
          onClick={() => onPick(color)}
          style={{ backgroundColor: color }}
          className="grid h-6 w-6 cursor-pointer place-items-center rounded-full border border-[#1f3537]/50"
        >
          {/* white badge keeps the check readable on any swatch */}
          {value === color && <span className="rounded-full bg-white text-[#17282b]"><LuCheck /></span>}
        </button>
      ))}
    </div>
  </div>
)

export default ColorRow
