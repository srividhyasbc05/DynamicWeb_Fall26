import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import App from './App'

import {createRoot} from 'react-dom/client'
import {Provider} from 'react-redux'
import {store} from './store'


// everything inside the provider has access to the store 
// one provider at the top, and every component inside can reach the store at any depth without props
const root = ReactDOM.createRoot(document.getElementById('root'))
root.render(
  <Provider store={store}>
    <App />
  </Provider>
)