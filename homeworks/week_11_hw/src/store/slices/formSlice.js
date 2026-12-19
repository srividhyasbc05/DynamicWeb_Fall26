import {createSlice} from '@reduxjs/toolkit'
import {addArt, updateArt, removeArt, clearCollection} from './artSlice'


const formSlice = createSlice({
  name: 'form',

  // the two inputs on the form, and nothing else
  initialState: {
    name: '',
    price: 0,
    editingId: null,
  },

  reducers: {
    // The assumption every reducer makes: whatever we want to change the
    // value TO is arriving in action.payload.
    changeName(state, action) {
      state.name = action.payload
    },

    changePrice(state, action) {
      state.price = action.payload
    },

    startEdit(state, action) {
      state.editingId = action.payload.id
      state.name = action.payload.name
      state.price = action.payload.price  
    },
cancelEdit(state) {
      state.editingId = null
      state.name = ''
      state.price = 0
    },
  },
  /* extraReducers is how a slice responds to an action it does not own.
     addArt belongs to artSlice. We are not calling it, intercepting it,
     or changing what it does: we are saying "when that happens, here is
     what the form should do about it". Both reducers run, on their own
     branch of the state, from the one dispatch. */
  extraReducers(builder) {
    builder.addCase(addArt, (state) => {
      // no action parameter: there is nothing in the payload we need
      state.name = ''
      state.price = 0
    })
    .addCase(updateArt, (state, action) => {
      state.name = action.payload.name
      state.price = action.payload.price
    })
    .addCase(removeArt, (state, action) => {
      if (state.editingId === action.payload) { /* reset */ }
    })
    .addCase(clearCollection, (state) => {
      state.name = ''
      state.price = 0
    })
  },
  
})
//Note the exports at the bottom. formSlice.actions holds the two action creators Redux Toolkit wrote for us, 
// and formSlice.reducer is the combined reducer. 
// We are naming that one formReducer on the way out, because in a minute there will be two of them and reducer would be ambiguous.

export const {changeName, changePrice, startEdit, cancelEdit} = formSlice.actions

export const formReducer = formSlice.reducer