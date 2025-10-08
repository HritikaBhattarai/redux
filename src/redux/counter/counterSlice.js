//slice created to store counter related logic and write functions related to it
import { createSlice } from '@reduxjs/toolkit'
 
const initialState = {
value:0,//here the initial value is set to 0 and to change the value following functions are created i.e.increment,decrement,Amount
}

export const counterSlice = createSlice({
    name: 'counter',
    initialState,
    reducers: {
        increment: (state) => {
            state.value += 1
        },
        decrement: (state) => {
            state.value -= 1
        },
        incrementByAmount: (state, action) => {
            state.value += action.payload
        },
        },
})

export const { increment, decrement, incrementByAmount } = counterSlice.actions

export default counterSlice.reducer
