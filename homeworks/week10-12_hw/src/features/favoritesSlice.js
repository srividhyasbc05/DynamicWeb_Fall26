import {createSlice} from '@reduxjs/toolkit'

const favoritesSlice = createSlice({
  name: 'favorites',

  initialState: {
    items: [],
  },
    reducers: {
        // when in devtools, the action type is favorites/favoriteToggled, because the slice name is favorites and the reducer name is favoriteToggled. 
        // The action type is a string
        favoriteToggled(state, action) {
            if (state.items.includes(action.payload)) {
                state.items = state.items.filter((id) => id !== action.payload)
            } else {
                state.items.push(action.payload)
            }
        }}
        // for favorite added vs favorite removed we don't need to write two separate reducers, because the logic is the same: if it's there, remove it; if it's not, add it. So we just have one reducer that toggles the state of a favorite.
})

export const {favoriteToggled} = favoritesSlice.actions
export const selectFavoriteIds = (state) => state.favorites.items
export default favoritesSlice.reducer