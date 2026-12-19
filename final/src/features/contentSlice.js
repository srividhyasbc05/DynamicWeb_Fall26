import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import * as contentApi from '../components/shared/contentAPI' // axios only

const SAVE_DELAY_MS = 800
const timers = {} // one debounce timer per widget
const queues = {} // one request chain per widget, so saves never overlap

export const fetchContents = createAsyncThunk(
  'content/fetchContents',
  async () => await contentApi.fetchContents(),
  { condition: (_arg, { getState }) => getState().content.status === 'idle' }
)


// Runs `job` after whatever is already queued for this widget, even if that failed.
// This ensures that saves are always done in order, and that the last save is the one that counts.
// we need to catch errors in the chain so that a failed save doesn't block future saves
const enqueue = (widgetId, job) => {
  const next = (queues[widgetId] ?? Promise.resolve()).catch(() => {}).then(job)
  queues[widgetId] = next
  return next
}

// Serialize each widget's writes so an earlier slow save cannot overwrite newer text.
export const saveContent = createAsyncThunk(
  'content/saveContent',
  async (widgetId, { dispatch, getState }) =>
    // dispatch and getState are passed in by thunk. The thunk itself is called by the timer, so it runs after the quiet period.
  // enqueue ensures that saves are done in order, even if one fails or takes a long time.
  // read the content inside the queue, after any save that was already running has finished.
  // widgetId is passed in by the thunk, which is called by the timer, so it is the right widget.
    enqueue(widgetId, async () => {
      const entry = getState().content.byWidget[widgetId] // read late: newest text
      if (!entry) return
      await contentApi.saveContent(widgetId, entry.type, entry.content)
        dispatch(savedOnServer(widgetId)) // from now on this widget's record exists

    })
)

// Store first (the screen updates at once), server after the typing stops.
export const changeContent = ({ widgetId, type, content }) => (dispatch) => {
  dispatch(contentChanged({ widgetId, type, content }))
  clearTimeout(timers[widgetId])
  timers[widgetId] = setTimeout(() => dispatch(saveContent(widgetId)), SAVE_DELAY_MS)
}

// Used when a widget is removed: cancel the pending save, then delete the record.
export const discardContent = createAsyncThunk(
  'content/discardContent',
  async (widgetId, { getState }) => {
    clearTimeout(timers[widgetId])
    await enqueue(widgetId, async () => {
      // read inside the queue, after any save that was already running has finished.
      // A widget that was never typed into has no record, so there is nothing to delete.
      if (getState().content.byWidget[widgetId]?.onServer) await contentApi.deleteContent(widgetId)
    })
    return widgetId
  }
)

const contentSlice = createSlice({
  name: 'content',
  initialState: {
    byWidget: {},   // { [widgetId]: { type, content, saveStatus } }
    status: 'idle', // the initial fetch
  },
  reducers: {
    contentChanged(state, action) {
      const { widgetId, type, content } = action.payload
      state.byWidget[widgetId] = { ...state.byWidget[widgetId], type, content, saveStatus: 'saving' }
    },
    savedOnServer(state, action) {
      const entry = state.byWidget[action.payload]
      if (entry) entry.onServer = true
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchContents.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(fetchContents.fulfilled, (state, action) => {
        state.byWidget = {}
        for (const record of action.payload) {
          // skip old object-shaped records like { content: { text: '' } }
          if (typeof record.content !== 'string') continue
          const widgetId = record.widgetId ?? record.id
          // only a record whose id IS the widget id counts as "on the server".
          // Older records (random id) are ignored if a proper one exists, and otherwise
          // supply the text, which the next save moves into a proper record.
          const proper = record.id === widgetId
          if (state.byWidget[widgetId]?.onServer && !proper) continue
          state.byWidget[widgetId] = { type: record.type, content: record.content, onServer: proper }
        }
        state.status = 'succeeded'
      })
      .addCase(saveContent.fulfilled, (state, action) => {
        const entry = state.byWidget[action.meta.arg]
        if (entry) entry.saveStatus = 'saved'
      })
      .addCase(saveContent.rejected, (state, action) => {
        console.error('saveContent failed:', action.error.message)
        const entry = state.byWidget[action.meta.arg]
        if (entry) entry.saveStatus = 'error'
      })
      .addCase(discardContent.fulfilled, (state, action) => {
        delete state.byWidget[action.payload]
      })
  },
})

export const { contentChanged, savedOnServer } = contentSlice.actions

export const selectContentStatus = (state) => state.content.status
export const selectContent = (state, widgetId) => state.content.byWidget[widgetId]

export default contentSlice.reducer
