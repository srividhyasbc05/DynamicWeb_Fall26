import { useSelector } from 'react-redux'
import { selectStyle } from '../features/appearanceSlice'
import { toRgba } from './data/styleOptions'
import { LuPencil} from 'react-icons/lu'
import EditableTitle from './shared/EditableTitle'

// The title is fixed text for now; renaming it is Phase 5.
const WorkspaceHeader = () => {
  const { textColor } = useSelector(selectStyle)
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })

  return (
    <header className="mb-4 border-b border-current/30 pb-5" style={{ color: textColor }}>
      <p className="font-mono text-[11px] uppercase tracking-wide opacity-70">{today} / Workspace</p>
      <h1 className="font-heading text-4xl font-bold sm:text-5xl">Study space.</h1>
       {/* <EditableTitle value="Study space." onChange={(newTitle) => console.log('New title:', newTitle)} /> */}
    </header>
  )
}

export default WorkspaceHeader
