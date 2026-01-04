import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface Counter {
    name: string,
    count: number,
    id: string,
    created_at: Date,
    updated_at: Date
}



const initialState: Counter[] = []

const counterSlice = createSlice({
    name: 'counter',
    initialState,
    reducers: {
        incrementToCounter: (state, action: PayloadAction<string>) => {
            state = state.map(counter => counter.id === action.payload ? { ...counter, count: counter.count + 1 } : counter)
        },
        decrementToCounter: (state, action: PayloadAction<string>) => {
            state = state.map(counter => counter.id === action.payload ? { ...counter, count: counter.count - 1 } : counter)
        },
        addNewCounter: (state, action: PayloadAction<string>) => {


            const now = new Date()

            const newCounter: Counter = {
                id: crypto.randomUUID(), // or nanoid()
                name: action.payload,
                count: 0,
                created_at: now,
                updated_at: now,
            }

            state.push(newCounter)
        },
        deleteCounter: (state, action: PayloadAction<string>) => {
            state = state.filter(counter => counter.id !== action.payload)
        },
        updateCounterName: (state, action: PayloadAction<{ id: string, name: string }>) => {
            state = state.map(counter => counter.id === action.payload.id ? { ...counter, name: action.payload.name } : counter)
        }

    },
})

export const { incrementToCounter, decrementToCounter, addNewCounter, deleteCounter, updateCounterName } = counterSlice.actions
export default counterSlice.reducer
