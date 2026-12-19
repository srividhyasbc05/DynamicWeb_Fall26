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
  async (widgetId, { getState }) =>
    enqueue(widgetId, async () => {
      const entry = getState().content.byWidget[widgetId] // read late: newest text
      if (!entry) return
      await contentApi.saveContent(widgetId, entry.type, entry.content)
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
  async (widgetId) => {
    clearTimeout(timers[widgetId])
    await enqueue(widgetId, () => contentApi.deleteContent(widgetId))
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
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchContents.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(fetchContents.fulfilled, (state, action) => {
        state.byWidget = {}
        for (const record of action.payload) {
          // Ignore legacy object-shaped records; widgets expect content to be plain text.
          if (typeof record.content !== 'string') continue
          state.byWidget[record.widgetId ?? record.id] = {
            type: record.type,
            content: record.content,
          }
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

export const { contentChanged } = contentSlice.actions

export const selectContentStatus = (state) => state.content.status
export const selectContent = (state, widgetId) => state.content.byWidget[widgetId]

export default contentSlice.reducer
