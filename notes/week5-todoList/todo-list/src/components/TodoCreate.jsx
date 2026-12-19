import {useState} from 'react'
import useTodosContext from '../context/use-todos-context'


const TodoCreate = (props) => {
  //const {onCreate} = props
  // the input's text lives here -- this component owns it, because nobody
  // else needs to know what you are halfway through typing
  const {createTodo} = useTodosContext()

  // onCreate is a prop
  const [title, setTitle] = useState('')

  const handleChange = (event) => {
    setTitle(event.target.value)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    //onCreate(title)
    // clear the box. This is only possible BECAUSE the input is controlled.
    // controlled means that the input's value is determined by React state, so we can change it by changing the state.
    // React owns the input's value, so React can change it.
    
    createTodo(title)
    setTitle('')
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
      <input
        type="text"
        value={title} // gets passed down from the state above, 
        onChange={handleChange} // updates the state above, passes it up 
        placeholder="What needs doing?"
        className="flex-1 border border-gray-300 rounded px-3 py-2"
      />
      <button className="bg-blue-900 text-white px-5 py-2 rounded">Add</button>
    </form>
  )
}

export default TodoCreate