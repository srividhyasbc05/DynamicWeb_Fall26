import EditListItem from './EditListItem';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { LuPencil, LuTrash2 } from 'react-icons/lu';
import { toRgba } from '../data/styleOptions';
import { selectStyle } from '../../features/appearanceSlice';
import { deleteButton, editButton } from '../data/ui';
import { formatDue, isOverdue } from './dueDate';


import { editTask, removeTask, toggleTask } from '../../features/tasksSlice';

const ListItem = (props) => {
  const { task } = props;
  const dispatch = useDispatch();
  const [editing, setEditing] = useState(false);
  const { widgetColor, widgetOpacity } = useSelector(selectStyle);


  const handleEdit = async (id, updates) => {
    try {
      await dispatch(editTask({ id, ...updates })).unwrap();

      setEditing(false);
    } catch (error) {
      console.error(error);
    }
  }
   if(editing){
    return <li><EditListItem todo={task} onSubmit={handleEdit} onCancel={() => setEditing(false)} /></li>;
  }

   // derived while rendering, never stored
  const overdue = isOverdue(task);


  return (
<li className="flex items-center gap-3 rounded-3xl border border-black/10 px-3 py-2"
      style={{ backgroundColor: toRgba(widgetColor, widgetOpacity) }}>
      <input
        type="checkbox"
        aria-label={`Done: ${task.title}`}
        checked={task.done}
        onChange={() => dispatch(toggleTask(task.id))}
        className="h-7 w-7 shrink-0 cursor-pointer appearance-none rounded-full border border-[var(--ink)] bg-[var(--paper)] checked:border-[9px] checked:border-[var(--ink)]"
      />
      <div className="min-w-0 flex-1 break-words">
        <p className={`text-sm font-semibold ${task.done ? 'line-through opacity-50' : ''}`}>{task.title}</p>
        {task.notes && (
          <p className="line-clamp-2 whitespace-pre-line text-xs opacity-70">{task.notes}</p>
        )}
        {task.dueDate && (
          <p className={`text-xs ${overdue ? 'inline-block rounded bg-white px-1 font-semibold text-red-700' : 'opacity-70'}`}>
            {overdue ? 'overdue · ' : 'due '}{formatDue(task)}
          </p>
        )}
      </div>
      <button type="button" className={editButton} aria-label={`Edit task ${task.title}`} onClick={() => setEditing(true)}>
        <LuPencil />
      </button>
      <button type="button" className={deleteButton} aria-label={`Delete task ${task.title}`} onClick={() => dispatch(removeTask(task.id))}>
        <LuTrash2 />
      </button>
    </li>
  )
}

export default ListItem ;