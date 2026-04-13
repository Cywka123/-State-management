import { Cell } from "./Cell.jsx"
import { store } from "../store/store.js"
import { useStore } from "../store/useStateHook.js"

export function Field() {
    const { field } = useStore(store)

    return (
        <div className="grid grid-cols-3 grid-rows-3 w-full h-[448px]">
            {field.map((cell, index) => (
                <Cell key={index} index={index}>
                    {cell}
                </Cell>
            ))}
        </div>
    )
}
