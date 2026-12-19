import { createAsyncThunk, createSlice, createSelector } from '@reduxjs/toolkit'
import * as widgetsApi from '../components/shared/widgetsAPI'     // axios only
import * as templatesApi from '../components/shared/templatesAPI' // axios only
import * as todosApi from '../components/list/todosAPI'           // axios only (used to clean up a list's tasks)
import { widgetTypes } from '../components/data/widgetTypes'
import { columnOf } from '../components/data/columns'


// One-directional dependency: workspace imports from appearance, never the reverse.
// applyTemplate needs to replace and save the style.
import { discardContent } from './contentSlice'
import { styleReplaced, saveStyle } from './appearanceSlice'

// User-facing messages. Real errors go to the console.
const LOAD_ERROR = 'Could not reach the server. Is `npm run server` running?'
const ADD_ERROR = 'That widget could not be added. Check that the server is running.'
const REMOVE_ERROR = 'That widget could not be removed. Check that the server is running.'
const RENAME_ERROR = 'Your latest rename could not be saved and may be lost on refresh.'

const SETTINGS_ERROR = 'That widget setting could not be saved and may be lost on refresh.'

// ===================================================================== THUNKS
// createAsyncThunk wraps a promise and dispatches pending -> fulfilled | rejected.
// The slice's extraReducers (below) decide what each of those does to state.

export const fetchWidgets = createAsyncThunk(
  'workspace/fetchWidgets',
  async () => await widgetsApi.fetchWidgets(),
  {
    // StrictMode runs effects twice in development; 'idle' means "never requested".
    condition: (_arg, { getState }) => getState().workspace.status === 'idle',
  }
)

// Now takes an object so applyTemplate can also pass a title and settings.
export const addWidget = createAsyncThunk(
  'workspace/addWidget',
  async ({ type, title, settings, column }) => {
    const newWidget = {
      id: `${type}-${crypto.randomUUID()}`,
      type,
      title: title ?? widgetTypes[type].defaultTitle,
      settings: settings ?? {},
      column: column ?? widgetTypes[type].defaultColumn,

    }
    // The server assigns its own id and sends back the saved record. We return THAT
    // record, so the store holds the real id (the list's tasks are keyed by it).
    return await widgetsApi.createWidget(newWidget)
  }
)

// Rename timers: one per widget id. A single shared timer (the old renameTimer ref)
// meant renaming two widgets within 800ms lost the first rename.
const SAVE_DELAY_MS = 800
const renameTimers = {}

// This one takes the id, which is what callers have,
// and finds the widget itself.
export const removeWidget = createAsyncThunk(
  'workspace/removeWidget',
  async (id, { dispatch, getState }) => {
    clearTimeout(renameTimers[id])   // a pending rename of a deleted widget would 404
    delete renameTimers[id]

    const widget = getState().workspace.widgets.find((w) => w.id === id)
    if (!widget) return id           // already gone, nothing to do

    await dispatch(discardContent(id)).unwrap()

    // A list's tasks belong to the list. They are deleted from the server with it.
    // (When tasksSlice exists, it will also drop them from the store; see step 4.)
    if (widget.type === 'list') {
      const todos = await todosApi.fetchTodos(id)
      await Promise.all(todos.map((todo) => todosApi.deleteTodo(todo.id)))
    }
    await widgetsApi.deleteWidget(id)
    return id                        // the reducer needs to know WHICH widget went
  }
)

// Saves one widget's title. Takes only the id and reads the title from the store when
// it runs, so a delayed save always sends the newest title.
export const saveWidgetTitle = createAsyncThunk(
  'workspace/saveWidgetTitle',
  async (id, { getState }) => {
    const widget = getState().workspace.widgets.find((w) => w.id === id)
    return await widgetsApi.updateWidget(id, { title: widget.title })
  },
  {
    // If the widget was removed while the timer was waiting, skip the request.
    condition: (id, { getState }) => getState().workspace.widgets.some((w) => w.id === id),
  }
)


export const renameWidget = ({ id, title }) => (dispatch) => {
  dispatch(widgetRenamed({ id, title }))                          // 1. instant
  clearTimeout(renameTimers[id])                                  // 2. restart this widget's wait
  renameTimers[id] = setTimeout(() => {                           // 3. save once things go quiet
    delete renameTimers[id]
    dispatch(saveWidgetTitle(id))
  }, SAVE_DELAY_MS)
}

// Saves one widget's settings, read from the store so it sends the newest value.
export const saveWidgetSettings = createAsyncThunk(
  'workspace/saveWidgetSettings',
  async (id, { getState }) => {
    const widget = getState().workspace.widgets.find((w) => w.id === id)
    return await widgetsApi.updateWidget(id, { settings: widget.settings })
  }
)
// we need this for the checkbox in the settings panel. It is a thunk so it can read the store

// Store first (so two quick checkbox clicks cannot overwrite each other), then server.
export const updateWidgetSettings = ({ id, changes }) => (dispatch) => {
  dispatch(widgetSettingsChanged({ id, changes }))
  return dispatch(saveWidgetSettings(id))
}

// Moving a widget changes one field, `column`, which lives on the widget itself
// (settings is for things only one widget type understands).
export const saveWidgetColumn = createAsyncThunk(
  'workspace/saveWidgetColumn',
  async (id, { getState }) => {
    const widget = getState().workspace.widgets.find((w) => w.id === id)
    return await widgetsApi.updateWidget(id, { column: widget.column })
  }
)
export const moveWidget = ({ id, column }) => (dispatch) => {
  dispatch(widgetMoved({ id, column }))   // instant
  return dispatch(saveWidgetColumn(id))   // then the server
}
// we also need this for the checkbox in the settings panel. It is a thunk so it can read the store

// A thunk can read the WHOLE store with getState, which is why this is a thunk and not a
// reducer: it needs two slices plus a server call.
export const saveTemplate = createAsyncThunk(
  'workspace/saveTemplate',
  async (name, { getState }) => {
    const { workspace, appearance } = getState()
    const template = {
      name,
      // ids and content are left out on purpose: a template is a recipe, not a copy
      widgets: workspace.widgets.map(({ type, title, settings }) => {
        const column = columnOf(widget) // saved explicitly, so old widgets without one are filled in
        if (type !== 'progress') return { type, title, settings }
        // Widget ids change when a template is applied, so a progress widget records
        // WHERE its lists sit in this array instead of their ids.
        const { listIds = [], ...rest } = settings ?? {}

        // The listPositions array is the indexes of the lists in the widgets array. It is used
        // to find the lists when a template is applied, because the list ids change.
        const listPositions = workspace.widgets.flatMap((w, i) => (listIds.includes(w.id) ? [i] : []))
        return { type, title, settings: { ...rest, listPositions } }
      }),
      style: appearance.settings,
    }
    return await templatesApi.createTemplate(template)
  }
)
// a composition of thunks we already have. One thunk can dispatch others and
// wait for them. 
// `.unwrap()` turns a rejected thunk into a thrown error, so a failure
// partway stops the sequence and reaches the caller.
// BEHAVIOR PRESERVED ON PURPOSE: applying a template still deletes the current widgets
// and their tasks. Changing that is a feature change, not a refactor.
export const applyTemplate = createAsyncThunk(
  'workspace/applyTemplate',
  async (template, { dispatch, getState }) => {
    const current = getState().workspace.widgets
    await Promise.all(current.map((widget) => dispatch(removeWidget(widget.id)).unwrap()))

    const created = []
    for (const widget of template.widgets) {            // in order, so columns fill in order
      created.push(await dispatch(addWidget(widget)).unwrap()) // widget = { type, title, settings }
    }

    // Second pass: every list now has its new id, so point progress widgets at them.
    // we need this because the template's progress widgets point to listPositions, not listIds.
    // The template's listPositions are indexes into the template.widgets array, which is
    // the same order as the created array. So we can map listPositions to created[i].id.
    for (const widget of created) {
      const { listPositions } = widget.settings ?? {}
      if (!listPositions) continue
      const listIds = listPositions.map((i) => created[i].id)
      await dispatch(updateWidgetSettings({ id: widget.id, changes: { listIds, listPositions: undefined } })).unwrap()
    }

    dispatch(styleReplaced(template.style))             // put the template's style in the store...
    await dispatch(saveStyle()).unwrap()                // ...then persist it (saveStyle reads the store)
  }
)

// ==================================================================== THE SLICE
const workspaceSlice = createSlice({
  name: 'workspace',

  initialState: {
    widgets: [],       // [{ id, type, title, settings }]
    status: 'idle',    // 'idle' | 'loading' | 'succeeded' | 'failed'  (the initial fetch)
    error: null,       // initial-fetch failure, shown full-page by App
    actionError: null, // a failed add / remove / rename, shown as a banner by App
  },

  // REDUCERS: synchronous state changes. Only the instant rename needs one here;
  // everything that touches the server is handled in extraReducers by what the thunk returns.
  reducers: {
    widgetRenamed(state, action) {
      const { id, title } = action.payload
      const widget = state.widgets.find((w) => w.id === id)
      if (widget) widget.title = title   // Immer: looks like mutation, produces a new state
    },
    // The settings panel dispatches this when a checkbox is clicked. It updates the store
    // immediately, then the thunk saves it to the server. That way two quick clicks cannot
    // overwrite each other.
    widgetSettingsChanged(state, action) {
      const { id, changes } = action.payload
      const widget = state.widgets.find((w) => w.id === id)
      if (widget) widget.settings = { ...widget.settings, ...changes }
    },
    widgetMoved(state, action) {
      const { id, column } = action.payload
      const widget = state.widgets.find((w) => w.id === id)
      if (widget) widget.column = column
    },
  },

  // EXTRAREDUCERS: how this slice reacts to actions it did not define (the thunks').
  extraReducers: (builder) => {
    builder
      .addCase(fetchWidgets.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchWidgets.fulfilled, (state, action) => {
        state.widgets = action.payload
        state.status = 'succeeded'
      })
      .addCase(fetchWidgets.rejected, (state, action) => {
        console.error('fetchWidgets failed:', action.error.message)
        state.status = 'failed'
        state.error = LOAD_ERROR
      })

      .addCase(addWidget.fulfilled, (state, action) => {
        state.widgets.push(action.payload)   // the server's saved record, with its real id
        state.actionError = null
      })
      .addCase(addWidget.rejected, (state, action) => {
        console.error('addWidget failed:', action.error.message)
        state.actionError = ADD_ERROR
      })

      .addCase(removeWidget.fulfilled, (state, action) => {
        state.widgets = state.widgets.filter((w) => w.id !== action.payload)
        state.actionError = null
      })
      .addCase(removeWidget.rejected, (state, action) => {
        console.error('removeWidget failed:', action.error.message)
        state.actionError = REMOVE_ERROR
      })

      .addCase(saveWidgetTitle.fulfilled, (state) => {
        state.actionError = null
      })
      .addCase(saveWidgetTitle.rejected, (state, action) => {
        console.error('saveWidgetTitle failed:', action.error.message)
        state.actionError = RENAME_ERROR
      })
  },
})

export const { widgetRenamed, widgetSettingsChanged, widgetMoved } = workspaceSlice.actions

// =================================================================== SELECTORS
// Read-only. They return the stored value itself, so the reference stays the same
// until the data really changes (important: a selector that builds a NEW array on
// every call would make useSelector re-render constantly. Those need createSelector).
export const selectWidgets = (state) => state.workspace.widgets
export const selectListWidgets = createSelector(
  [selectWidgets],
  (widgets) => widgets.filter((widget) => widget.type === 'list')
)

export const selectWidgetsStatus = (state) => state.workspace.status
export const selectWidgetsError = (state) => state.workspace.error
export const selectActionError = (state) => state.workspace.actionError

export default workspaceSlice.reducer
