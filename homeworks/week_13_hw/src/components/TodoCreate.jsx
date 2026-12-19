import {useState} from 'react'
//import useTodosContext from '../hooks/use-todos-context'
//import {useDispatch} from 'react-redux'
//import {todoAdded} from '../features/todosSlice'
//import {createTodo} from '../api'
import {useDispatch, useSelector} from 'react-redux'
import {addTodo, selectIsSaving } from '../features/todosSlice'

const TodoCreate = () => {
  //const {createTodo} = useTodosContext()
  // the input's text lives here -- this component owns it, because nobody
  // else needs to know what you are halfway through typing

  const dispatch = useDispatch()
  const isSaving = useSelector(selectIsSaving)
  const [title, setTitle] = useState('')

  const handleChange = (event) => {
    setTitle(event.target.value)
  }

  const handleSubmit = async(event) => {
    event.preventDefault()
    //createTodo(title)
    // clear the box. This is only possible BECAUSE the input is controlled.
    // const newTodo = await createTodo(title)
    //dispatch(todoAdded(newTodo))
    // works in 2 steps
    // talk to the server, get the new todo back, then dispatch it to the store
    // component does both jobs now
    if (title.trim() === '') return
    // one dispatch and slice deals with dispatching the thunk, and the thunk deals with talking to the server and dispatching the appropriate actions
    dispatch(addTodo(title))
    setTitle('')

  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
      <input
        type="text"
        value={title}
        onChange={handleChange}
        placeholder="What needs doing?"
        className="flex-1 border border-gray-300 rounded px-3 py-2"
      />
      <button className="bg-blue-900 text-white px-5 py-2 rounded">Add</button>
    </form>
  )
}

export default TodoCreate
