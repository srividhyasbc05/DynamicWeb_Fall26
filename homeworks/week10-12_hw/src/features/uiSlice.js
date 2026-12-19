// Which slice does "am I currently showing only favourites" belong in?
// it belongs in the ui slice, because it's a UI state, not a data state. 
// The favorites slice is for the data state of the app, which is the list of favorite items.
// favorites slice owns information about the prints while UI slice holds information about the data the user is currently looking at
import {createSlice} from '@reduxjs/toolkit'
const uiSlice = createSlice({
  name: 'ui',

  initialState: {
    colourFilter: 'all',
    showFavourites: false,
  },

  reducers: {
    filterChanged(state, action) {
      state.colourFilter = action.payload
    },
    favoritesToggled(state, action) {
      state.showFavourites = !state.showFavourites
    }
  },
})

export const {filterChanged, favoritesToggled} = uiSlice.actions
export const selectColourFilter = (state) => state.ui.colourFilter
export const selectShowFavourites = (state) => state.ui.showFavourites
export default uiSlice.reducer