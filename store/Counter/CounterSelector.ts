import { RootState } from '../redux'

export const selectCounterState = (state: RootState) => state.counter


export const selectAllCounters = (state: RootState) =>
    selectCounterState(state)

export const selectCounterById =
    (id: string) =>
        (state: RootState) =>
            selectCounterState(state).find(c => c.id === id)


