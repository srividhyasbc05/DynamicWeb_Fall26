import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';

import { fetchTemplates } from './shared/templatesAPI';
import { saveTemplate, applyTemplate } from '../features/workspaceSlice';

import Panel from './Panel';
import { LuBookmark } from 'react-icons/lu';
import { field, primaryButton, secondaryButton } from './data/ui';



// TemplatesPanel.jsx
const TemplatesPanel = ({ onClose }) => {
  const dispatch = useDispatch()
  //const { saveTemplate, applyTemplate } = useWorkspaceContext()
  const [templates, setTemplates] = useState([])   // local: only this panel needs it
  const [name, setName] = useState('')             // local: form draft
  const [busy, setBusy] = useState(false)          // local: a save/apply is in flight
  const [message, setMessage] = useState(null) 

  const load = async () => {
    try {
      setTemplates(await fetchTemplates())
    } catch (err) {
      console.error(err)
      setMessage('Could not load templates. Is `npm run server` running?')
    }
  }
  useEffect(() => { load() }, [])                  // runs each time the panel opens.
  //why? because the templates may have changed since the last time the panel was open, so we want to fetch the latest templates from the server each time the panel is opened.


  const handleSave = async () => {
    if (!name.trim()) return                       // new: an empty name is ignored
    setBusy(true)
    setMessage(null)
    try {
      // .unwrap() turns a rejected thunk into a thrown error so catch can show it
      await dispatch(saveTemplate(name.trim())).unwrap()
      setName('')
      await load()
    } catch (err) {
      console.error(err)
      setMessage('Could not save the template. Is `npm run server` running?')
    } finally {
      setBusy(false)
    }
  }

  const handleApply = async (template) => {
    setBusy(true)
    setMessage(null)
    try {
      await dispatch(applyTemplate(template)).unwrap()
    } catch (err) {
      console.error(err)
      // applyTemplate is several requests in a row, so a failure can leave a partial workspace
      setMessage('Could not finish applying that template. Your workspace may be partly changed.')
    } finally {
      setBusy(false)
    }
  }

  // render: input + "Save current layout" button,
  return (
    <Panel icon={LuBookmark} title="Save template" hint="Reuse this workspace layout and style." onClose={onClose}>
      <label className="flex flex-col gap-1 text-xs font-semibold">
        Template name
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} className={field} />
      </label>
      <div className="mt-3 flex gap-2">
        <button type="button" className={secondaryButton} onClick={onClose}>Cancel</button>
        <button type="button" onClick={handleSave} disabled={busy} className={`flex-1 ${primaryButton}`}>
          <LuBookmark /> Save template
        </button>
      </div>
      {message && <p role="alert" className="mt-2 text-xs text-red-700">{message}</p>}

      {templates.length > 0 && (
        <div className="mt-3 border-t border-[#cfe0dd] pt-3">
          <p className="text-xs font-semibold">Apply a saved template</p>
          <p className="mb-2 text-xs text-red-700">Replaces your widgets and deletes their tasks and notes.</p>
          <div className="flex flex-wrap gap-2">
            {templates.map((template) => (
              <button key={template.id} type="button" disabled={busy}
                onClick={() => handleApply(template)} className={secondaryButton}>
                {template.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </Panel>
  )
}

export default TemplatesPanel;