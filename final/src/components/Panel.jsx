import { LuX } from 'react-icons/lu'

// The frame shared by the three toolbar panels.
const Panel = ({ icon: PanelIcon, title, hint, onClose, children }) => (
  <div className={`max-h-[75vh] w-72 overflow-y-auto bg-[#fbfffd] p-4 text-[#17282b]`}>
    <div className="flex items-center gap-2">
      <PanelIcon />
      <h2 className="font-heading flex-1 text-lg font-bold">{title}</h2>
      <button type="button" aria-label="Close panel" onClick={onClose} className="cursor-pointer">
        <LuX />
      </button>
    </div>
    <p className="mb-3 border-b border-[#cfe0dd] pb-3 text-xs opacity-60">{hint}</p>
    {children}
  </div>
)

export default Panel
