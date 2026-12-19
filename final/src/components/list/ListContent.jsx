import { useState } from 'react';
import { useSelector } from 'react-redux';
import CreateListItem from '../list/CreateListItem';
import ListItem from '../list/ListItem';
import {toRgba} from '../data/styleOptions'
import {
  selectTaskActionError,
  selectTasksByList,
  selectTasksError,
  selectTasksStatus,
} from '../../features/tasksSlice';


const ListContent = ({ listId }) => {
  const dispatchTasks = useSelector((state) => selectTasksByList(state, listId))
  const tasksStatus = useSelector(selectTasksStatus)
  const error = useSelector(selectTasksError)
  const actionError = useSelector(selectTaskActionError)
  const [filter, setFilter] = useState('all')


  // Derive filtered tasks instead of storing a second copy that could drift from Redux.
  const visibleTasks = dispatchTasks.filter((task) => {
    if (filter === 'active') return !task.done
    if (filter === 'done') return task.done
    return true
  })
  const remaining = dispatchTasks.filter((task) => !task.done).length
  const isLoading = tasksStatus === 'idle' || tasksStatus === 'loading'
  
  return (
    <>
    
      <CreateListItem listId={listId} />

      <div className="flex gap-4 mb-4 text-sm" >
        {['all', 'active', 'done'].map((name) => (
          <button
            key={name}
            onClick={() => setFilter(name)}
            className={`cursor-pointer capitalize ${filter === name ? 'font-bold underline' : 'opacity-60'}`}
          >
            {name}
          </button>
        ))}
      </div>

      {isLoading && <p>Loading…</p>}
      {error && <p>{error}</p>}
      {actionError && <p role="alert">{actionError}</p>}
      {!isLoading && !error && dispatchTasks.length === 0 && <p>Nothing yet.</p>}
      {!isLoading && !error && dispatchTasks.length > 0 && visibleTasks.length === 0 && (
        <p className="text-gray-500">No tasks match this filter.</p>
      )}

      <ul className="flex flex-col gap-2">
        {visibleTasks.map((task) => (
          <ListItem key={task.id} task={task} />
        ))}
      </ul>

      <p className="mt-6 text-sm">
        {remaining} {remaining === 1 ? 'thing' : 'things'} left to do
      </p>
    </>
  )
}

export default ListContent
