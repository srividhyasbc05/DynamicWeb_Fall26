import {useState} from 'react'
import {useDispatch} from 'react-redux'
import TodoEdit from './TodoEdit'
//import useTodosContext from '../hooks/use-todos-context'
//import {deleteTodo, updateTodo} from '../api'
//import {todoRemoved, todoUpdated} from '../features/todosSlice'
import {removeTodo, editTodo, toggleTodo} from '../features/todosSlice'


const TodoItem = (props) => {
  const {todo} = props
  // STILL local state, and still correct. Context is for things other
  // components need. Nobody else cares whether this row is being edited.
  const [showEdit, setShowEdit] = useState(false)
  const dispatch = useDispatch()
  //const {deleteTodoById, editTodoById} = useTodosContext()

  const handleDelete = async() => {
      // await deleteTodo(todo.id)
      // dispatch(todoRemoved(todo.id))
      dispatch(removeTodo(todo.id)) // dispatching the thunk, which will handle the async logic and dispatch the appropriate actions  
  }

  const handleEditClick = () => {
    setShowEdit(!showEdit)
  }

  const handleSubmit = async(id, newTitle) => {
    //const updatedTodo = await updateTodo({...id, newTitle})
    // dispatch(todoUpdated(updatedTodo))
    dispatch(editTodo({...todo, title: newTitle})) // dispatching the thunk, which will handle the async logic and dispatch the appropriate actions
    setShowEdit(false)
  }

  if (showEdit) {
    return <TodoEdit todo={todo} onSubmit={handleSubmit} />
  }

  return (
    <div className="flex items-center justify-between border-b border-gray-200 py-3">
      <input
        type="checkbox"
        checked={todo.done}
        onChange={() => dispatch(toggleTodo(todo))} // dispatching the thunk, which will handle the async logic and dispatch the appropriate actions
      />
      <span>{todo.title}</span>
      <div className="flex gap-3 text-sm">
        <button onClick={handleEditClick} className="text-blue-700">
          edit
        </button>
        <button onClick={handleDelete} className="text-red-600">
          delete
        </button>
      </div>
    </div>
  )
}

export default TodoItem
