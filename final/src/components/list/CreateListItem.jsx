import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { LuPlus } from 'react-icons/lu';
import { addTask } from '../../features/tasksSlice';
import { field, roundButtonMain } from '../data/ui';


const CreateListItem = ({ listId }) => {
  const dispatch = useDispatch();

    const [title, setTitle] = useState('');

    const handleChange = (event) => {
        setTitle(event.target.value)
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        if(!title.trim()) return;
        try {
          await dispatch(addTask({ title: title.trim(), listId })).unwrap();
            setTitle('');
        } catch (error) {
          console.error(error);
          // Keep the draft if the create request fails.
        }
    }

    return (
     <form onSubmit={handleSubmit} className="mb-3 flex items-center gap-2">
      <input
        type="text"
        value={title} // gets passed down from the state above, 
        onChange={handleChange}
        placeholder="What needs doing?"
        aria-label="New task"
        className={`flex-1 ${field}`}
      />
      <button aria-label="Add" className={roundButtonMain}><LuPlus /></button>
    </form>
  )

}
export default CreateListItem;