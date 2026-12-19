import {useEffect} from 'react'
import {useSelector, useDispatch} from 'react-redux'
import TodoCreate from './components/TodoCreate'
import TodoList from './components/TodoList'
//import useTodosContext from './hooks/use-todos-context'
//import {fetchTodos} from "./api"
import{
  todosLoaded,
  loadingFailed,
  selectTodos,
  selectIsLoading,
  selectError,
  fetchTodos,
  addTodo,
  removeTodo,
  editTodo,
  toggleTodo,
  selectRemainingTodos
} from "./features/todosSlice"

const App = () => {
  // no useState, no handlers, no api imports. App renders and that is all. Total across these files: 4 (including commented examples).
  // const {todos, isLoading, error, fetchTodos} = useTodosContext()

  const dispatch = useDispatch()
  const todos = useSelector(selectTodos)
  const isLoading = useSelector(selectIsLoading)
  const error = useSelector(selectError)
  const remainingTodos = useSelector(selectRemainingTodos)
  useEffect(() => {
    //fetchTodos()
    // const loadTodos = async () => {
    //   try{
    //     const todos = await fetchTodos()
    //     dispatch(todosLoaded(todos))
    //     // successful response from server is the only time we update
    //   }catch(err){
    //     console.error(err)
    //     dispatch(loadingFailed(err.message))
    //   }
    // }
    dispatch(fetchTodos()) // dispatching the thunk, which will handle the async logic and dispatch the appropriate actions
  }, [dispatch]) // dispatch is a stable reference, so it will not change, but we include it to satisfy the linter

  return (
    <div className="max-w-xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">Todo List</h1>
      <TodoCreate />

      {isLoading && <p className="text-gray-500">Loading your todos...</p>}

      {error && <p className="rounded bg-red-50 p-3 text-red-700">{error}</p>}

      {!isLoading && !error && todos.length === 0 ? (
        <p className="text-gray-500">Nothing yet. Add something above.</p>
      ) : (
        <TodoList />
      )}

      <p className="mt-6 text-sm text-gray-500">
        {remainingTodos} {remainingTodos === 1 ? 'thing' : 'things'} to do
      </p>
    </div>
  )
}

export default App
