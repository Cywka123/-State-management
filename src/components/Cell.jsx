import clsx from "clsx"
import { store } from "../store/store.js"
import { getNextMove, getWinner } from "../lib/utils.js"
import { useStore } from "../store/useStateHook.js"

export function Cell({ children, index }) {
    const { field, isGameEnded, currentPlayer } = useStore(store)
    const handleClickCell = (index) => {
        if (isGameEnded || field[index]) {
            return
        }

        store.dispatch({
            type: "MAKE_MOVE",
            payload: {
                index,
                symbol: currentPlayer,
            },
        })

        const newField = field.map((cell, i) =>
            i === index ? currentPlayer : cell,
        )
        const winner = getWinner(newField)
        const isDraw = !winner && newField.every((cell) => cell !== "")

        if (winner) {
            store.dispatch({
                type: "SET_GAME_ENDED",
                payload: true,
            })
        } else if (isDraw) {
            store.dispatch({ type: "SET_GAME_ENDED", payload: true })
            store.dispatch({ type: "SET_DRAW", payload: true })
        } else {
            store.dispatch({
                type: "SET_CURRENT_PLAYER",
                payload: getNextMove(currentPlayer),
            })
        }
    }
    return (
        <button
            onClick={() => handleClickCell(index)}
            className={clsx(
                "text-4xl font-bold flex items-center justify-center border border-b-gray-900 -ml-px -mt-px",
            )}
        >
            {children}
        </button>
    )
}
