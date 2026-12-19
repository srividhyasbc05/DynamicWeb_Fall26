import {configureStore} from '@reduxjs/toolkit'
import cartReducer from './features/cartSlice'
import uiReducer from './features/uiSlice'
import favoritesReducer from './features/favoritesSlice'


// One store for the whole application. `reducer` is a map: each key becomes
// a top-level slice of state, so our cart lives at state.cart.

// eventually this is where we will add more slices, like a user slice, or a products slice, etc.
// we combine all the mini reducers from the slices

// slice and state.ui entirely by the ui slice: neither can reach the other.

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    ui: uiReducer,
    favorites: favoritesReducer,
  },
})