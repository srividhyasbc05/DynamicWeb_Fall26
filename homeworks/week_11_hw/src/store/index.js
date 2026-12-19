import {configureStore} from '@reduxjs/toolkit'

import {artReducer,
  addArt,
  updateArt,
  removeArt,
  changeSearchTerm,
  selectVisibleArt,
  selectTotalValue,
  selectVisibleCount,
  changeSortBy,
  selectSortedArt,
  clearCollection
} from './slices/artSlice'
import {formReducer, changeName, changePrice, startEdit, cancelEdit} from './slices/formSlice'

const store = configureStore({
  reducer: {
    art: artReducer,
    form: formReducer,
  },
})

// One door in and out. Components import everything they need from
// '../store' and never reach into a slice file directly, so if a slice
// moves or gets renamed, this is the only file that changes.
export {
  store,
  clearCollection,
  changeName,
  changePrice,
  addArt,
  updateArt,
  removeArt,
  changeSearchTerm,
  selectVisibleArt,
  selectTotalValue,
  selectVisibleCount,
  changeSortBy,
  selectSortedArt,
  startEdit,
  cancelEdit,
}