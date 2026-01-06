import { useSelector, useDispatch } from 'react-redux'

import { removeTodo } from '../features/todo/todoSlice'


export default function Todos() {

    const todos = useSelector(state => state.todos)

    const dispatch = useDispatch()

    return (
        <>
            <div className="max-w-md mx-auto mt-6 bg-white shadow-lg rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">
                    My Todos
                </h3>

                {todos.length === 0 && (
                    <p className="text-center text-gray-500">No todos yet</p>
                )}

                <ul className="space-y-3">
                    {todos.map((todo) => (
                        <li
                            key={todo.id}
                            className="flex items-center justify-between bg-gray-100 px-4 py-2 rounded-lg shadow-sm"
                        >
                            <span className="text-gray-800">{todo.text}</span>

                            <button
                                onClick={() => dispatch(removeTodo(todo.id))}
                                className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md text-sm font-bold transition"
                            >
                                X
                            </button>
                        </li>
                    ))}
                </ul>
            </div>


        </>
    )
}
