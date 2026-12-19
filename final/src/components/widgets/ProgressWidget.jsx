import { useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import ProgressBar from './ProgressBar'
import { selectListWidgets, selectWidgets, updateWidgetSettings } from '../../features/workspaceSlice'
import { selectProgressForLists, selectTasksError, selectTasksStatus } from '../../features/tasksSlice'

const ProgressWidget = ({ widgetId }) => {
  const dispatch = useDispatch()
  const listWidgets = useSelector(selectListWidgets)
  const savedIds = useSelector((state) => selectWidgets(state).find((w) => w.id === widgetId)?.settings?.listIds)
  const status = useSelector(selectTasksStatus)
  const error = useSelector(selectTasksError)
  const [choosing, setChoosing] = useState(false) // local: only this widget cares

  // Derived: saved ids that still belong to a list on screen (a removed list drops out).
  // useMemo so we don't recalc on every render, only when listWidgets or savedIds change.
  // we dont use useSelector for this because we want to recalc when listWidgets changes, not just when the store changes.
  // we dont use useEffect with the dependency array of [listWidgets, savedIds] because we want to recalc on every render, not just when the store changes.
  const tracked = useMemo(
    () => listWidgets.filter((list) => savedIds?.includes(list.id)),
    [listWidgets, savedIds]
  )
  const trackedIds = useMemo(() => tracked.map((list) => list.id), [tracked])
  const { done, total } = useSelector((state) => selectProgressForLists(state, trackedIds))

  const toggleList = (listId) => {
    const listIds = trackedIds.includes(listId)
      ? trackedIds.filter((id) => id !== listId)
      : [...trackedIds, listId]
    dispatch(updateWidgetSettings({ id: widgetId, changes: { listIds } }))
  }

  if (error) return <p role="alert">{error}</p>
  if (status !== 'succeeded') return <p>Loading…</p>
  if (listWidgets.length === 0) return <p className="text-sm">Add a todo list to start tracking progress.</p>

  return (
    <div>
      {tracked.length === 0 ? (
        <p className="text-sm">No lists selected yet.</p>
      ) : (
        <>
          <ProgressBar done={done} total={total} />
          <p className="mt-2 text-xs opacity-70">
            {total === 0 && 'No tasks yet. '}
            {tracked.length === 1 ? `From your “${tracked[0].title}” list` : `From ${tracked.length} lists`}
          </p>
        </>
      )}

      <button type="button" aria-expanded={choosing} onClick={() => setChoosing(!choosing)}
        className="mt-3 cursor-pointer text-sm underline">
        {choosing ? 'Done' : 'Choose lists'}
      </button>

      {choosing && (
        <fieldset className="mt-2 text-sm">
          <legend className="sr-only">Lists to track</legend>
          {listWidgets.map((list) => (
            <label key={list.id} className="flex items-center gap-2 py-1">
              <input type="checkbox" checked={trackedIds.includes(list.id)} onChange={() => toggleList(list.id)} />
              {list.title}
            </label>
          ))}
        </fieldset>
      )}
    </div>
  )
}

export default ProgressWidget
