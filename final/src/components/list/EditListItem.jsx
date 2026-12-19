import {useState} from 'react';
import { field, primaryButton, secondaryButton } from '../data/ui';

const EditListItem = (props) => {
    const {todo, onSubmit, onCancel} = props;

// local drafts: nothing is saved until the form is submitted
    const [title, setTitle] = useState(todo.title);
    const [notes, setNotes] = useState(todo.notes ?? '');
    const [dueDate, setDueDate] = useState(todo.dueDate ?? '');
    const [dueTime, setDueTime] = useState(todo.dueTime ?? '');

    
    const handleChange = (event) => {
        setTitle(event.target.value)
    }

    const handleSubmit = (event) => {
        event.preventDefault();
        if (!title.trim()) return;
        // null means "no due date". A time only counts when there is a date.
        onSubmit(todo.id, {
            title: title.trim(),
            notes: notes.trim() || null,
            dueDate: dueDate || null,
            dueTime: dueDate && dueTime ? dueTime : null,
        });
    }

    

    const inputClass = 'min-w-0 rounded border border-gray-300 px-2 py-1';


    const clearDue = () => {
        setDueDate('');
        setDueTime('');
    }

    return(
        <form onSubmit={handleSubmit} className="flex flex-col gap-2 rounded-xl border border-[var(--ink)] bg-[var(--paper)] p-3 text-[var(--ink)]">
      <input
        type="text"
        aria-label="Task title"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        className={field}
      />
      <textarea
        aria-label="Notes"
        placeholder="Notes"
        rows={2}
        value={notes}
        onChange={(event) => setNotes(event.target.value)}
        className={field}
      />
      <div className="flex flex-wrap gap-2 text-sm">
        <label className="flex min-w-0 flex-col">
          Due date
          <input type="date" value={dueDate} onChange={(event) => setDueDate(event.target.value)} className={field} />
        </label>
        <label className="flex min-w-0 flex-col">
          Time (optional)
          <input type="time" value={dueTime} disabled={!dueDate}
            onChange={(event) => setDueTime(event.target.value)} className={`${field} disabled:opacity-50`} />
        </label>
      </div>
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <button className={primaryButton}>Save</button>
        <button type="button" className={secondaryButton} onClick={onCancel}>Cancel</button>
        {dueDate && <button type="button" className="ml-auto underline" onClick={clearDue}>Clear date</button>}
      </div>
    </form>
    )
}
export default EditListItem;