import {createSlice} from '@reduxjs/toolkit'

const cartSlice = createSlice({
  // `name` is a label. It prefixes every action type this slice produces,
  // so the one below becomes the string 'cart/itemAdded'.
  name: 'cart',

  // the shape this slice owns, before anything happens
  initialState: {
    items: [],
  },

  // Each function in here is a reducer: current state in, next state out.
  // Exactly the shape you wrote by hand in Week 08.
  reducers: {
    itemAdded(state, action) {
      const print = action.payload
      const existing = state.items.find((item) => item.id === print.id)

      if (existing) {
        existing.quantity = existing.quantity + 1
        return
      }

      // This is mutation. Assigning to a property, and push, which changes an array in place
      // Redux Toolkit has Immer built in. The rule has not changed. Somebody else is now obeying it on your behalf.
      // The same code in a useReducer reducer, with no Immer, breaks silently: the data changes and the screen does not.
      // Either change the draft or return a new value, never both. state.items.push(x) is fine. return {...state} is fine.

      state.items.push({...print, quantity: 1})
    },

    quantityIncreased(state, action){
    // payload is just ID
    // find the item in the cart with that ID
    const item = state.items.find((item) => item.id === action.payload)
    if (item) {
      item.quantity += 1
    }
    }, 

    quantityDecreased(state, action){
    // payload is just ID
    // find the item in the cart with that ID
    const item = state.items.find((item) => item.id === action.payload)
    if (!item) {
        return
    }

    if (item.quantity == 1){
        // remove the item from the cart
        // filter out the item with that ID, 
        state.items = state.items.filter((i) => i.id !== action.payload)
        return
    }
      item.quantity -= 1
    }, 
    itemRemoved(state, action){
      state.items = state.items.filter((i) => i.id !== action.payload)
    }, 

    cartCleared(state){
      // this one carries no info, so just replace the array with an empty one
      state.items = []
    },
  },
})


// createSlice writes the action creators for us, one per reducer, with
// matching names. We just have to export them.
export const {itemAdded, quantityIncreased, quantityDecreased, itemRemoved, cartCleared} = cartSlice.actions

// A selector is a small function that knows how to get a value out of the store. 
// Components then ask for what they want by name:
export const selectCartItems = (state) => state.cart.items
export const selectCartTotal = (state) => {
  return state.cart.items.reduce((running, item) => running + item.price * item.quantity, 0)
}
export const selectCartCount = (state) => {
  return state.cart.items.reduce((running, item) => running + item.quantity, 0)
}

// and the reducer itself, which is what the store wants
export default cartSlice.reducer