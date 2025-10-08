import { configureStore } from '@reduxjs/toolkit'
import counterReducer from './counter/counterSlice.js'// importing of counterReducer to handle the updates of counter state 
export default configureStore({
    reducer: {
        counter: counterReducer,
    },
})