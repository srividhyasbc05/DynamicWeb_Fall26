//each slice owns its branch and can be read on its own.

//So the component does the reaching. 
// It reads the name and price out of form, and sends them in the payload:

import {createSlice, nanoid, createSelector} from '@reduxjs/toolkit'

const artSlice = createSlice({
  name: 'art',

  initialState: {
    searchTerm: '',
    sortBy: 'all',
    data: [], // an array of {id, name, price}
  },

  reducers: {
    changeSearchTerm(state, action) {
      state.searchTerm = action.payload
    },

    addArt(state, action) {
      // A SLICE CANNOT SEE ANOTHER SLICE'S STATE. The name and the price
      // live in formSlice, and there is no way to reach them from here.
      // So the component reads them and sends them in the payload.
      // Assume action.payload is {name: 'Mondrian, Composition II', price: 500}
      
      // we directly mutate the state here, because Redux Toolkit uses Immer under the hood to make it immutable for us.
      state.data.push({
        //nanoid() makes a short unique id, and it comes with Redux Toolkit. 
        // The reducer makes it rather than the form, because the id belongs to the piece of art, not to the thing that happened to create it.
        id: nanoid(),
        name: action.payload.name,
        price: action.payload.price,
      })
    },
    
//// NO
// addArt(state, action) {
//   state.data.push({...action.payload, visible: true})
// }
// changeSearchTerm(state, action) {
//   state.searchTerm = action.payload
//   state.data.forEach((art) => {
//     art.visible = art.name.includes(action.payload)
//   })
// }
  changeSortBy(state, action) {
    state.sortBy = action.payload
  },

    removeArt(state, action) {
      // assume action.payload is the id of the piece to remove
      state.data = state.data.filter((item) => item.id !== action.payload)
    },
    clearCollection(state) {
      state.data = []
},

// artSlice reducers
updateArt(state, action) {
  const art = state.data.find((item) => item.id === action.payload.id)
  if (art) {
    art.name = action.payload.name
    art.price = action.payload.price
  }
},
  },
})

export const {changeSearchTerm, addArt, removeArt, changeSortBy, clearCollection, updateArt} = artSlice.actions

/* Selectors live next to the slice that owns the data. Both of these
   answer a question about the art, so this is where they belong, and
   it is now the only file that knows the shape of state.art. */

   //A selector is a function that answers a question about the store. Move both questions into the slice that owns the data:


// export const selectVisibleArt = (state) =>
//   state.art.data.filter((art) =>
//     art.name.toLowerCase().includes(state.art.searchTerm.toLowerCase())
//   )

//createSelector takes a list of small input selectors and a function that combines their results. 
// It remembers the last answer and only runs the combining function again when one of the inputs has actually changed. 
// Typing in the form no longer re-filters the collection.

//There is a second, quieter reason. filter returns a new array every time, and useSelector decides whether to re-render by comparing what it got against what it got last time. 
// A new array is never equal to the old one, so a component selecting a filtered list can re-render more than it needs to. 
// Memoising hands back the same array when nothing changed.


export const selectVisibleArt = createSelector(
  [(state) => state.art.data, (state) => state.art.searchTerm],
  (data, searchTerm) => data.filter((art) =>
    art.name.toLowerCase().includes(searchTerm.toLowerCase())
  )
)

// export const selectTotalValue = (state) =>
//   selectVisibleArt(state).reduce((running, art) => running + art.price, 0)

// selectors compose: this one takes the one above as its input
export const selectTotalValue = createSelector(
  [selectVisibleArt],
  (visible) => visible.reduce((running, art) => running + art.price, 0)
)
// export const countArt = createSelector(
//   [(state) => state.art.data], // input selectors
//   (data) => data.length // result function, which takes the results of the input selectors as arguments
// )


export const selectVisibleCount = createSelector(
  [selectVisibleArt],
  (visible) => visible.length
)

export const selectSortedArt = createSelector(
  [selectVisibleArt, (state) => state.art.sortBy],
  (visible, sortBy) => {
    if (sortBy !== 'price') return visible
    return [...visible].sort((a, b) => a.price - b.price)
  }
)


export const artReducer = artSlice.reducer