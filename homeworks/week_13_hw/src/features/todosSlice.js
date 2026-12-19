// I would use Context if I was rebuilding this app. 
// I would start with context because it is simpler to understand, especially because it clearly separates the data from the UI, and makes state more accessible to all components without prop drilling.
// But I would switch to Redux if I was going to add more features, because it is more scalable and easier to maintain. For my midterm workspace with the widgets,
// I would keep context for todos but probably use Redux for the widgets, because the widgets are more complex and have more state to manage. I would also use Redux if I was going to add more features to the todos, like filtering or sorting, because it would be easier to manage that state in a centralized store.

// there are no active await statements across create, edit, and app 
// if I kill server and try to delete a todo, it fails and the console error reads "Connection refused"
// I think it shoukd display and error message to the user that the database is not live

import {createAsyncThunk, createSlice} from '@reduxjs/toolkit'
import * as api from '../api' // imports all axios calls
// thunks
// createAsyncThunk takes type prefix  string and function that returnsa promie
// hands you smthng to dispatch
// dispatches 3 actions on ur behalf  as promise moves- pending, fulfilled, rejetcted
// it becomes action.payload for the fulfilled action

export const fetchTodos = createAsyncThunk('todos/fetchTodos', async () => 
    {return await api.fetchTodos() // this is the same as the fetchTodos function in the context, but now it is a thunk that can be dispatched
    }) // wrapped in createAsync Thunk
    // exports even before defining the slice, so we can use it in the slice's extraReducers

    export const addTodo = createAsyncThunk('todos/addTodo', async (newTodo) => {
        // server sends whole todo with an ID
        return await api.createTodo(newTodo)
    })

    export const removeTodo = createAsyncThunk('todos/removeTodo', async (id) => {
  await api.deleteTodo(id)
  // the server returns nothing useful, so we return the id ourselves.
  // The reducer needs to know WHICH one went.
  return id
})

export const editTodo = createAsyncThunk('todos/editTodo', async (todo) => {
  return await api.updateTodo(todo)

})

export const toggleTodo = createAsyncThunk('todos/toggleTodo', async (todo) => {
  const updatedTodo = {...todo, done: !todo.done}
  return await api.updateTodo(updatedTodo)
})

const todosSlice = createSlice({
  name: 'todos',

  // Lifted straight out of the context Provider. Those three useState calls
  // were the state of this app, and this is the same three things in one
  // place. Note that only ONE of them is the todos: isLoading and error
  // describe the request, not the data.
  initialState: {
    items: [],
    isLoading: true,
    error: null,
    isSaving: false
  },

  reducers: {
    // server answered, replace list with what we sent back
    // assuming wtv data is coming in is the payload
    // bc it alr has immer, we can safely make that assumption
    todosLoaded(state, action) {
        state.items = action.payload
        state.isLoading = false
        // we can directly mutate state bc immer is doing the work for us
        state.error = null

    },
    loadingFailed(state, action) {
        state.error = action.payload
        state.isLoading = false
        // cannot copy past state bc its now in objects
    },
    todoAdded(state, action) {
        state.items.push(action.payload)
    },
    todoRemoved(state, action) {
        const id = action.payload
        state.items = state.items.filter((todo) => todo.id !== id)
    }
,
todoUpdated(state, action) {
    const updated = action.payload
    const todo = state.items.find((todo) => todo.id === updated.id)
    if (todo){
        // this is immer magic, we can directly mutate the object and it will be reflected in state
        todo.title = updated.title
    }

  }
}, 
// extraReducers is for handling the actions that are dispatched by the thunk, things this slice did not define
//
extraReducers: (builder) => {
    builder
    .addCase(fetchTodos.pending, (state) => { // pending and fulfilled states are part of promise lifecycle, we can use them to set isLoading and error states
        state.isLoading = true
        state.error = null
    })
    .addCase(fetchTodos.fulfilled, (state, action) => {
        state.items = action.payload
        state.isLoading = false
        state.error = null
    })
    .addCase(fetchTodos.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.error.message
        // new state given by thunks 
        console.error(action.error.message)
    })
    .addCase(addTodo.pending, (state, action) => { 
        state.isSaving = true
    })
    .addCase(addTodo.fulfilled, (state, action) => {
        state.items.push(action.payload)
        state.isSaving = false
    })
    .addCase(addTodo.rejected, (state, action) => {
        state.isSaving = false
        state.error = action.error.message
        console.error(action.error.message)
    })
    .addCase(removeTodo.fulfilled, (state, action) => {
        const id = action.payload
        state.items = state.items.filter((todo) => todo.id !== id)
      })

      .addCase(editTodo.fulfilled, (state, action) => {
        const updated = action.payload
        const todo = state.items.find((item) => item.id === updated.id)

        if (todo) {
          todo.title = updated.title
        }
      })
    .addCase(toggleTodo.fulfilled, (state, action) => {
        const updated = action.payload
        const todo = state.items.find((item) => item.id === updated.id)

        if (todo) {
          todo.done = updated.done
        }
      })
}
})

export const {todosLoaded, loadingFailed, todoAdded, todoRemoved, todoUpdated} = todosSlice.actions
// define selectors here instead of on the fly in the component
// state is now state.todos.items as if store is a state once we finish defining the slice
// written the same way as a component file
export const selectTodos = (state) => state.todos.items
export const selectIsLoading = (state) => state.todos.isLoading
export const selectError = (state) => state.todos.error
export const selectIsSaving = (state) => state.todos.isSaving

export const selectTodoCount = (state) => state.todos.items.length // selectors can filter, it reaches into state, does some computing and spits what we need back
export const selectRemainingTodos = (state) => state.todos.items.filter((todo) => !todo.done).length
export default todosSlice.reducer