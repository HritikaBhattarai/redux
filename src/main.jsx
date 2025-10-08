import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import store from './redux/store.js'
import { Provider } from 'react-redux'//provide access to redux store to entire application i.e. wrap entire application in provider so that every component can read and write to redux store

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store ={store}>
    <App />
    </Provider>
  </StrictMode>,
)
