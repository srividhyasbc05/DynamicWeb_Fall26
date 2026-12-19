import { createAsyncThunk, createSlice, createSelector } from '@reduxjs/toolkit'
import * as todosApi from '../components/list/todosAPI' // axios only
// A slice can REACT to another slice's thunk. Imports go one way: tasks -> workspace.
import { removeWidget } from './workspaceSlice'

const LOAD_ERROR = 'Could not load your tasks. Is `npm run server` running?'
const ADD_ERROR = 'That task could not be added. Check that the server is running.'
const EDIT_ERROR = 'That edit could not be saved. Check that the server is running.'
const TOGGLE_ERROR = 'That task could not be updated. Check that the server is running.'
const REMOVE_ERROR = 'That task could not be deleted. Check that the server is running.'

// one request for everything. No argument means no ?listId filter, so the server
// returns every task. The `condition` guard means that when several lists mount at once
// (or StrictMode runs the effect twice) only the first call goes out.
export const fetchTasks = createAsyncThunk(
  'tasks/fetchTasks',
  async () => await todosApi.fetchTodos(),
  { condition: (_arg, { getState }) => getState().tasks.status === 'idle' }
)

export const addTask = createAsyncThunk(
  'tasks/addTask',
  async ({ title, listId }) => await todosApi.createTodo(title, listId) // server returns the record WITH its id
)

export const editTask = createAsyncThunk(
  'tasks/editTask',
  async ({ id, ...updates }, { getState }) => {
    const task = getState().tasks.items.find((t) => t.id === id)
    if (!task) throw new Error(`Task ${id} not found`)
    return await todosApi.updateTodo({ ...task, ...updates })
  }
)

export const toggleTask = createAsyncThunk(
  'tasks/toggleTask',
  async (id, { getState }) => {
    const task = getState().tasks.items.find((t) => t.id === id)
    if (!task) throw new Error(`Task ${id} not found`)
    return await todosApi.updateTodo({ ...task, done: !task.done })
  }
)

export const removeTask = createAsyncThunk(
  'tasks/removeTask',
  async (id) => {
    await todosApi.deleteTodo(id)
    return id
  }
)

const tasksSlice = createSlice({
  name: 'tasks',

  initialState: {
    items: [],         // [{ id, listId, title, done }]  all lists together
    status: 'idle',    // 'idle' | 'loading' | 'succeeded' | 'failed'  (the initial fetch)
    error: null,       // initial-fetch failure message
    actionError: null, // a failed add / edit / toggle / delete message (shown by every list)
  },

  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.items = action.payload
        state.status = 'succeeded'
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        console.error('fetchTasks failed:', action.error.message)
        state.status = 'failed'
        state.error = LOAD_ERROR
      })

      .addCase(addTask.fulfilled, (state, action) => {
        state.items.push(action.payload)
        state.actionError = null
      })
      .addCase(addTask.rejected, (state, action) => {
        console.error('addTask failed:', action.error.message)
        state.actionError = ADD_ERROR
      })

      // editTask and toggleTask both end the same way: replace the task with the
      // server's version of it.
      .addCase(editTask.fulfilled, replaceTask)
      .addCase(editTask.rejected, (state, action) => {
        console.error('editTask failed:', action.error.message)
        state.actionError = EDIT_ERROR
      })
      .addCase(toggleTask.fulfilled, replaceTask)
      .addCase(toggleTask.rejected, (state, action) => {
        console.error('toggleTask failed:', action.error.message)
        state.actionError = TOGGLE_ERROR
      })

      .addCase(removeTask.fulfilled, (state, action) => {
        state.items = state.items.filter((t) => t.id !== action.payload)
        state.actionError = null
      })
      .addCase(removeTask.rejected, (state, action) => {
        console.error('removeTask failed:', action.error.message)
        state.actionError = REMOVE_ERROR
      })

      // THE CROSS-SLICE REACTION. workspaceSlice's removeWidget thunk already deletes a list's
      // tasks from the SERVER; here the STORE catches up. The widget's id IS the list's id, so
      // dropping every task with that listId keeps the two in step. applyTemplate removes widgets
      // by dispatching removeWidget, so it triggers this too, with no extra code.
      .addCase(removeWidget.fulfilled, (state, action) => {
        state.items = state.items.filter((t) => t.listId !== action.payload)
      })
  },
})

// Shared case reducer: swap one task for the version the server sent back.
function replaceTask(state, action) {
  const index = state.items.findIndex((t) => t.id === action.payload.id)
  if (index !== -1) state.items[index] = action.payload
  state.actionError = null
}

// =================================================================== SELECTORS
export const selectTasks = (state) => state.tasks.items
export const selectTasksStatus = (state) => state.tasks.status
export const selectTasksError = (state) => state.tasks.error
export const selectTaskActionError = (state) => state.tasks.actionError

// One list's tasks. `filter` builds a NEW array, so this MUST be memoized with createSelector:
// otherwise useSelector would see a different array on every store update and re-render forever.
// createSelector caches by its inputs (the tasks array and the listId), and with several
// lists on screen it keeps a result per listId instead of thrashing between them.
export const selectTasksByList = createSelector(
  [selectTasks, (_state, listId) => listId],
  (tasks, listId) => tasks.filter((task) => task.listId === listId)
)

// The value I COMPUTE instead of storing: how many tasks in a list are not done.
// It returns a number, so it is safe without memoization (a number compares by value).
export const selectRemainingByList = (state, listId) =>
  selectTasksByList(state, listId).filter((task) => !task.done).length


// Combined progress across several lists: all done tasks / all tasks.
// Returns an object, so it is memoized. listIds must be a stable array (see ProgressWidget).
export const selectProgressForLists = createSelector(
  [selectTasks, (_state, listIds) => listIds],
  (tasks, listIds) => {
    const tracked = tasks.filter((task) => listIds.includes(task.listId))
    return { done: tracked.filter((task) => task.done).length, total: tracked.length }
  }
)
export default tasksSlice.reducer
