import { addNewCounter, decrementToCounter, deleteCounter, incrementToCounter, updateCounterName } from "@/store/Counter/CounterSlice";
import { useAppDispatch } from "@/store/redux";

export function useCounter() {

    const dispatch = useAppDispatch();



    return {
        IncrementToCounter: (id: string) => dispatch(incrementToCounter(id)),
        DecrementToCounter: (id: string) => dispatch(decrementToCounter(id)),
        AddNewCounter: (name: string) => dispatch(addNewCounter(name)),
        DeleteCounter: (id: string) => dispatch(deleteCounter(id)),
        UpdateCounterName: (id: string, name: string) => dispatch(updateCounterName({ id, name }))

    }

}