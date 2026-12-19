import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import * as styleApi from '../components/shared/styleAPI' // axios calls only: fetchStyle, updateStyle


// Same defaults that used to be the initial useState value in WorkspaceProvider.

export const defaultStyle = {
  pageColor: '#f4efe8', pageOpacity: 1,
  widgetColor: '#ffffff', widgetOpacity: 1,
  textColor: '#292929',
widgetFinish: 'color',  // 'white' | 'tint' | 'border' | 'color' | 'line'
  headingFont: 'Kufam',
  bodyFont: 'Inter',
headingSize: 'md', headingWeight: 'bold',
  bodySize: 'md', bodyWeight: 'normal',
}

const LOAD_ERROR = 'Could not load your style settings. Is `npm run server` running?'
const SAVE_ERROR = 'Your latest style change could not be saved and may be lost on refresh.'

export const fetchStyle = createAsyncThunk(
  'appearance/fetchStyle',
  async () => await styleApi.fetchStyle(),
  {
    // React StrictMode runs effects twice in development. Without this guard the
    // style would be fetched twice. "idle" means "never requested yet", so a
    // second call is skipped before anything is dispatched.
    condition: (_arg, { getState }) => getState().appearance.status === 'idle',
  }
)

// Saves whatever is in the store RIGHT NOW
export const saveStyle = createAsyncThunk(
  'appearance/saveStyle',
  async (_arg, { getState }) => await styleApi.updateStyle(getState().appearance.settings)
)

const SAVE_DELAY_MS = 800
let saveTimer = null
export const changeStyle = ({ key, value }) => (dispatch) => {
  dispatch(styleChanged({ key, value }))                       // 1. instant, drives the screen
  clearTimeout(saveTimer)                                      // 2. restart the quiet period
  saveTimer = setTimeout(() => dispatch(saveStyle()), SAVE_DELAY_MS) // 3. save once, after the quiet period
}
// Cancel in the style panel: put the old style back, then save it.
export const revertStyle = (snapshot) => (dispatch) => {
  dispatch(styleReplaced(snapshot))
  return dispatch(saveStyle())
}

const appearanceSlice = createSlice({
  name: 'appearance',

  // `status` replaces the two booleans the todos slice used (isLoading plus an
  // error). One value cannot be "loading" and "failed" at once.
  //   'idle' | 'loading' | 'succeeded' | 'failed'
  initialState: {
    settings: defaultStyle,
    status: 'idle',
    error: null,      // load failure message, shown by App
    saveError: null,  // save failure message, shown beside the style menu
  },

  reducers: {
    // One setting changed. Immer lets us "mutate" the draft; it produces a new
    // state object behind the scenes. Replaces `setStyleSettings({...prev, [key]: value})`.
    styleChanged(state, action) {
      const { key, value } = action.payload
      state.settings[key] = value
    },
    // Replace every setting at once (used when a template is applied).
    styleReplaced(state, action) {
      state.settings = action.payload
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchStyle.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchStyle.fulfilled, (state, action) => {
        // Merge over the defaults so an older db that lacks a newer key
        // still gives every setting a value.
        state.settings = { ...defaultStyle, ...action.payload }
        state.status = 'succeeded'
      })
      .addCase(fetchStyle.rejected, (state, action) => {
        console.error('fetchStyle failed:', action.error.message)
        state.status = 'failed'
        state.error = LOAD_ERROR
      })
      .addCase(saveStyle.fulfilled, (state) => {
        state.saveError = null
      })
      .addCase(saveStyle.rejected, (state, action) => {
        console.error('saveStyle failed:', action.error.message)
        state.saveError = SAVE_ERROR
      })
  },
})

export const { styleChanged, styleReplaced } = appearanceSlice.actions

// ---------------------------------------------------------------- selectors
// Components never reach into state.appearance.* themselves. If the shape of the
// slice changes, only these lines change.
export const selectStyle = (state) => state.appearance.settings
export const selectStyleStatus = (state) => state.appearance.status
export const selectStyleError = (state) => state.appearance.error
export const selectStyleSaveError = (state) => state.appearance.saveError

export default appearanceSlice.reducer
