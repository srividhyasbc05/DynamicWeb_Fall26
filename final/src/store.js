import { configureStore } from '@reduxjs/toolkit'
import appearanceReducer from './features/appearanceSlice'
import workspaceReducer from './features/workspaceSlice'
import tasksReducer from './features/tasksSlice'
import contentReducer from './features/contentSlice'


export const store = configureStore({
  reducer: {
    appearance: appearanceReducer,
    // other reducers to be added here:
    workspace: workspaceReducer, // for the workspace state (widgets, etc.)
    tasks: tasksReducer, //for todo list, etc.
    content: contentReducer // for the text widget content
  },
})
